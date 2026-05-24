"use strict";

const fs = require("node:fs");
const fsPromises = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFile } = require("node:child_process");
const originalFs = require("original-fs");
const originalFsPromises = originalFs.promises;
const { promisify } = require("node:util");
const { app, BrowserWindow, Menu, dialog, ipcMain, shell } = require("electron");

const PUBLISH_CHANNEL = "deduction-editor:publish-game";
const RUNTIME_DEFAULT_PREVIEW_SIZE = "1920x1080";
const PUBLISH_SETTINGS_FILE_NAME = "publish-settings.json";
const MAX_GAME_ICON_BYTES = 8 * 1024 * 1024;
const POWERSHELL_EXE_PATH = "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe";
const execFileAsync = promisify(execFile);
const ESSENTIAL_ELECTRON_RUNTIME_FILES = [
  "chrome_100_percent.pak",
  "chrome_200_percent.pak",
  "d3dcompiler_47.dll",
  "ffmpeg.dll",
  "icudtl.dat",
  "libEGL.dll",
  "libGLESv2.dll",
  "resources.pak",
  "snapshot_blob.bin",
  "v8_context_snapshot.bin",
  "vk_swiftshader.dll",
  "vk_swiftshader_icd.json",
  "vulkan-1.dll",
  "version",
  "LICENSE",
  "LICENSES.chromium.html",
];
const EXE_ICON_PATCH_POWERSHELL_SCRIPT = String.raw`
param(
  [Parameter(Mandatory=$true)][string]$ExePath,
  [Parameter(Mandatory=$true)][string]$IcoPath
)
$ErrorActionPreference = "Stop"

Add-Type -TypeDefinition @"
using System;
using System.IO;
using System.Runtime.InteropServices;

public static class ExeIconWriter
{
    [DllImport("kernel32.dll", SetLastError=true, CharSet=CharSet.Unicode)]
    private static extern IntPtr BeginUpdateResource(string pFileName, bool bDeleteExistingResources);

    [DllImport("kernel32.dll", SetLastError=true, CharSet=CharSet.Unicode)]
    private static extern bool UpdateResource(IntPtr hUpdate, IntPtr lpType, IntPtr lpName, ushort wLanguage, byte[] lpData, uint cbData);

    [DllImport("kernel32.dll", SetLastError=true)]
    private static extern bool EndUpdateResource(IntPtr hUpdate, bool fDiscard);

    private const int RT_ICON = 3;
    private const int RT_GROUP_ICON = 14;
    private const ushort LANG_NEUTRAL = 0;
    private const int ICONDIR_SIZE = 6;
    private const int ICONDIRENTRY_SIZE = 16;

    public static void Apply(string exePath, string icoPath)
    {
        byte[] ico = File.ReadAllBytes(icoPath);
        if (ico.Length < ICONDIR_SIZE)
        {
            throw new InvalidDataException("ICO file is too small.");
        }

        ushort reserved = BitConverter.ToUInt16(ico, 0);
        ushort type = BitConverter.ToUInt16(ico, 2);
        ushort count = BitConverter.ToUInt16(ico, 4);
        if (reserved != 0 || type != 1 || count == 0)
        {
            throw new InvalidDataException("ICO file is invalid.");
        }

        int entriesTableSize = ICONDIR_SIZE + (count * ICONDIRENTRY_SIZE);
        if (ico.Length < entriesTableSize)
        {
            throw new InvalidDataException("ICO entries are truncated.");
        }

        byte[][] iconImages = new byte[count][];
        byte[] groupData = new byte[ICONDIR_SIZE + (count * 14)];
        BitConverter.GetBytes((ushort)0).CopyTo(groupData, 0);
        BitConverter.GetBytes((ushort)1).CopyTo(groupData, 2);
        BitConverter.GetBytes(count).CopyTo(groupData, 4);

        ushort iconIdBase = 1;
        for (int index = 0; index < count; index++)
        {
            int entryOffset = ICONDIR_SIZE + (index * ICONDIRENTRY_SIZE);
            byte width = ico[entryOffset + 0];
            byte height = ico[entryOffset + 1];
            byte colorCount = ico[entryOffset + 2];
            byte reservedEntry = ico[entryOffset + 3];
            ushort planes = BitConverter.ToUInt16(ico, entryOffset + 4);
            ushort bitCount = BitConverter.ToUInt16(ico, entryOffset + 6);
            uint bytesInRes = BitConverter.ToUInt32(ico, entryOffset + 8);
            uint imageOffset = BitConverter.ToUInt32(ico, entryOffset + 12);

            if (bytesInRes == 0 || imageOffset + bytesInRes > (uint)ico.Length)
            {
                throw new InvalidDataException("ICO image data is invalid.");
            }

            byte[] imageBytes = new byte[bytesInRes];
            Buffer.BlockCopy(ico, (int)imageOffset, imageBytes, 0, (int)bytesInRes);
            iconImages[index] = imageBytes;

            ushort iconResourceId = (ushort)(iconIdBase + index);
            int groupEntryOffset = ICONDIR_SIZE + (index * 14);
            groupData[groupEntryOffset + 0] = width;
            groupData[groupEntryOffset + 1] = height;
            groupData[groupEntryOffset + 2] = colorCount;
            groupData[groupEntryOffset + 3] = reservedEntry;
            BitConverter.GetBytes(planes).CopyTo(groupData, groupEntryOffset + 4);
            BitConverter.GetBytes(bitCount).CopyTo(groupData, groupEntryOffset + 6);
            BitConverter.GetBytes(bytesInRes).CopyTo(groupData, groupEntryOffset + 8);
            BitConverter.GetBytes(iconResourceId).CopyTo(groupData, groupEntryOffset + 12);
        }

        IntPtr handle = BeginUpdateResource(exePath, false);
        if (handle == IntPtr.Zero)
        {
            throw new InvalidOperationException("BeginUpdateResource failed. Win32=" + Marshal.GetLastWin32Error());
        }

        bool committed = false;
        try
        {
            for (int index = 0; index < iconImages.Length; index++)
            {
                ushort iconResourceId = (ushort)(iconIdBase + index);
                if (!UpdateResource(handle, new IntPtr(RT_ICON), new IntPtr(iconResourceId), LANG_NEUTRAL, iconImages[index], (uint)iconImages[index].Length))
                {
                    throw new InvalidOperationException("UpdateResource RT_ICON failed. Win32=" + Marshal.GetLastWin32Error());
                }
            }

            bool wroteGroupIcon = false;
            int[] groupIconIds = new int[] { 1, 32512 };
            foreach (int groupIconId in groupIconIds)
            {
                if (UpdateResource(handle, new IntPtr(RT_GROUP_ICON), new IntPtr(groupIconId), LANG_NEUTRAL, groupData, (uint)groupData.Length))
                {
                    wroteGroupIcon = true;
                }
            }
            if (!wroteGroupIcon)
            {
                throw new InvalidOperationException("UpdateResource RT_GROUP_ICON failed. Win32=" + Marshal.GetLastWin32Error());
            }

            committed = true;
        }
        finally
        {
            if (!EndUpdateResource(handle, !committed))
            {
                throw new InvalidOperationException("EndUpdateResource failed. Win32=" + Marshal.GetLastWin32Error());
            }
        }
    }
}
"@

[ExeIconWriter]::Apply($ExePath, $IcoPath)
`;

function createEditorWindow() {
  const window = new BrowserWindow({
    width: 1700,
    height: 980,
    minWidth: 1200,
    minHeight: 760,
    autoHideMenuBar: true,
    backgroundColor: "#0a0f10",
    webPreferences: {
      preload: path.join(__dirname, "electron-preload.js"),
      contextIsolation: true,
      sandbox: false,
      nodeIntegration: false,
    },
  });

  window.loadFile(path.join(__dirname, "index.html"));
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  createEditorWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createEditorWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

ipcMain.handle(PUBLISH_CHANNEL, async (event, payload) => {
  try {
    return await publishGameBuild(event, payload);
  } catch (error) {
    console.error("Publish game failed:", error);
    return {
      ok: false,
      canceled: false,
      message: error && error.message ? String(error.message) : "Unknown publish error.",
    };
  }
});

async function publishGameBuild(event, payload) {
  const sourceRuntimeDirectory = resolveElectronRuntimeSourceDirectory();
  const normalizedPayload = normalizePublishPayload(payload);
  let selectedOutputDirectory = await getRememberedPublishOutputDirectory(normalizedPayload.publishTarget);
  const shouldPickNewOutputDirectory =
    normalizedPayload.changeOutputDirectory || !selectedOutputDirectory || !fs.existsSync(selectedOutputDirectory);
  if (shouldPickNewOutputDirectory) {
    const browserWindow = BrowserWindow.fromWebContents(event.sender) || null;
    const rememberedGameOutputDirectory =
      normalizedPayload.publishTarget === "demo" ? await getRememberedPublishOutputDirectory("game") : "";
    const fallbackOutputDirectory = rememberedGameOutputDirectory ? path.dirname(rememberedGameOutputDirectory) : "";
    const pickResult = await dialog.showOpenDialog(browserWindow, {
      title:
        normalizedPayload.publishTarget === "demo"
          ? "Choose Output Folder For Published Demo"
          : "Choose Output Folder For Published Game",
      defaultPath: selectedOutputDirectory || fallbackOutputDirectory || app.getPath("documents"),
      properties: ["openDirectory", "createDirectory"],
    });
    if (pickResult.canceled || !Array.isArray(pickResult.filePaths) || !pickResult.filePaths.length) {
      return { ok: false, canceled: true };
    }
    selectedOutputDirectory = pickResult.filePaths[0];
    await setRememberedPublishOutputDirectory(selectedOutputDirectory, normalizedPayload.publishTarget);
  }

  if (!selectedOutputDirectory) {
    throw new Error("No output folder selected.");
  }

  const buildDirectory = path.resolve(selectedOutputDirectory);
  const gameNameSafe = sanitizePathSegment(normalizedPayload.gameName, "Deduction Game");
  assertSafePublishOutputDirectory(buildDirectory, sourceRuntimeDirectory);

  await clearDirectoryContents(buildDirectory);

  const sourceExecutableName = path.basename(process.execPath);
  await copyTrimmedElectronRuntime(sourceRuntimeDirectory, buildDirectory, sourceExecutableName);

  const executableName = `${gameNameSafe}.exe`;
  const copiedExecutablePath = path.join(buildDirectory, sourceExecutableName);
  const executablePath = path.join(buildDirectory, executableName);
  if (fs.existsSync(copiedExecutablePath) && sourceExecutableName.toLowerCase() !== executableName.toLowerCase()) {
    await fsPromises.rename(copiedExecutablePath, executablePath);
  }

  const runtimeAppDirectory = path.join(buildDirectory, "resources", "app");
  await fsPromises.mkdir(runtimeAppDirectory, { recursive: true });
  await writeRuntimeAppFiles(runtimeAppDirectory, normalizedPayload);
  const resolvedExecutablePath = fs.existsSync(executablePath) ? executablePath : copiedExecutablePath;
  if (fs.existsSync(resolvedExecutablePath)) {
    await applyCustomGameIconToExecutableIfNeeded(
      resolvedExecutablePath,
      buildDirectory,
      normalizedPayload.gameIconDataUrl,
      normalizedPayload.gameIconFileName
    );
  }
  let launchError = "";
  if (fs.existsSync(resolvedExecutablePath)) {
    launchError = String(await shell.openPath(resolvedExecutablePath) || "");
    if (launchError) {
      console.warn("Published executable launch failed:", launchError);
    }
  } else {
    launchError = "Published executable was not found.";
  }

  return {
    ok: true,
    canceled: false,
    publishTarget: normalizedPayload.publishTarget,
    outputPath: buildDirectory,
    executablePath: resolvedExecutablePath,
    launched: !launchError,
    launchError,
  };
}

function normalizePublishPayload(payload) {
  if (!payload || typeof payload !== "object") {
    throw new Error("Publish payload is missing.");
  }
  const publishTarget = payload.publishTarget === "demo" ? "demo" : "game";
  const stateRaw = payload.state;
  if (!stateRaw || typeof stateRaw !== "object") {
    throw new Error("Publish payload has no state snapshot.");
  }
  if (!Array.isArray(stateRaw.levels) || !stateRaw.levels.length) {
    throw new Error(
      publishTarget === "demo"
        ? "Flag at least one level for the demo before publishing."
        : "Create at least one level before publishing."
    );
  }
  const state = JSON.parse(JSON.stringify(stateRaw));
  delete state.gameIconDataUrl;
  delete state.gameIconFileName;
  delete state.gameIcon;
  return {
    publishTarget,
    gameName: typeof payload.gameName === "string" ? payload.gameName : "Deduction Game",
    gameIconFileName: typeof payload.gameIconFileName === "string" ? payload.gameIconFileName : "",
    gameIconDataUrl: typeof payload.gameIconDataUrl === "string" ? payload.gameIconDataUrl : "",
    selectedLevelId: typeof payload.selectedLevelId === "string" ? payload.selectedLevelId : "",
    changeOutputDirectory: Boolean(payload.changeOutputDirectory),
    state,
  };
}

async function applyCustomGameIconToExecutableIfNeeded(executablePath, buildDirectory, rawIconDataUrl, rawIconFileName) {
  if (process.platform !== "win32") {
    return;
  }
  const iconDataUrl = typeof rawIconDataUrl === "string" ? rawIconDataUrl.trim() : "";
  if (!iconDataUrl) {
    return;
  }

  const iconBuffer = decodeBase64DataUrl(iconDataUrl);
  if (!isValidIcoBuffer(iconBuffer)) {
    throw new Error("The selected EXE icon is not a valid .ico file.");
  }

  const iconFileName = normalizeIcoFileName(rawIconFileName);
  const iconPath = path.join(buildDirectory, iconFileName);
  await fsPromises.writeFile(iconPath, iconBuffer);
  await patchExecutableIconWithPowerShell(executablePath, iconPath);
}

function normalizeIcoFileName(rawFileName) {
  const safeSegment = sanitizePathSegment(rawFileName || "game-icon.ico", "game-icon.ico");
  if (/\.ico$/i.test(safeSegment)) {
    return safeSegment;
  }
  const baseName = safeSegment.replace(/\.[^.]+$/, "").trim() || "game-icon";
  return `${baseName}.ico`;
}

function decodeBase64DataUrl(rawValue) {
  const value = String(rawValue || "").trim();
  const match = /^data:([^,]+),([\s\S]+)$/i.exec(value);
  if (!match) {
    throw new Error("Icon data is not a valid data URL.");
  }
  const metadata = match[1];
  if (!/;base64/i.test(metadata)) {
    throw new Error("Icon data URL is missing base64 content.");
  }
  const base64Payload = match[2].replace(/\s+/g, "");
  if (!base64Payload) {
    throw new Error("Icon data URL is empty.");
  }
  const iconBuffer = Buffer.from(base64Payload, "base64");
  if (!iconBuffer.length) {
    throw new Error("Icon data could not be decoded.");
  }
  if (iconBuffer.length > MAX_GAME_ICON_BYTES) {
    throw new Error("Icon file is too large. Use a .ico file smaller than 8 MB.");
  }
  return iconBuffer;
}

function isValidIcoBuffer(iconBuffer) {
  if (!Buffer.isBuffer(iconBuffer) || iconBuffer.length < 22) {
    return false;
  }
  const reserved = iconBuffer.readUInt16LE(0);
  const type = iconBuffer.readUInt16LE(2);
  const count = iconBuffer.readUInt16LE(4);
  if (reserved !== 0 || type !== 1 || count < 1) {
    return false;
  }
  const entriesOffset = 6;
  const entrySize = 16;
  if (iconBuffer.length < entriesOffset + count * entrySize) {
    return false;
  }
  for (let index = 0; index < count; index += 1) {
    const entryOffset = entriesOffset + index * entrySize;
    const bytesInRes = iconBuffer.readUInt32LE(entryOffset + 8);
    const imageOffset = iconBuffer.readUInt32LE(entryOffset + 12);
    if (!bytesInRes) {
      return false;
    }
    if (imageOffset + bytesInRes > iconBuffer.length) {
      return false;
    }
  }
  return true;
}

async function patchExecutableIconWithPowerShell(executablePath, iconPath) {
  const tempDirectory = app.getPath("temp");
  const scriptPath = path.join(tempDirectory, `dge-icon-patch-${crypto.randomUUID()}.ps1`);
  await fsPromises.writeFile(scriptPath, EXE_ICON_PATCH_POWERSHELL_SCRIPT, "utf8");
  try {
    const args = [
      "-NoProfile",
      "-ExecutionPolicy",
      "Bypass",
      "-File",
      scriptPath,
      "-ExePath",
      executablePath,
      "-IcoPath",
      iconPath,
    ];
    await execFileAsync(POWERSHELL_EXE_PATH, args, {
      windowsHide: true,
      timeout: 120000,
      maxBuffer: 2 * 1024 * 1024,
    });
  } catch (error) {
    const errorChunks = [
      error && typeof error.stderr === "string" ? error.stderr : "",
      error && typeof error.stdout === "string" ? error.stdout : "",
      error && error.message ? String(error.message) : "",
    ];
    const details = errorChunks
      .map((chunk) => chunk.trim())
      .filter(Boolean)
      .join("\n");
    throw new Error(details ? `Failed to apply EXE icon.\n${details}` : "Failed to apply EXE icon.");
  } finally {
    await fsPromises.rm(scriptPath, { force: true }).catch(() => {});
  }
}

async function clearDirectoryContents(directoryPath) {
  await fsPromises.mkdir(directoryPath, { recursive: true });
  const entries = await fsPromises.readdir(directoryPath, { withFileTypes: true });
  for (const entry of entries) {
    const entryPath = path.join(directoryPath, entry.name);
    await fsPromises.rm(entryPath, {
      recursive: true,
      force: true,
      maxRetries: 3,
      retryDelay: 100,
    });
  }
}

function getPublishSettingsPath() {
  return path.join(app.getPath("userData"), PUBLISH_SETTINGS_FILE_NAME);
}

async function readPublishSettings() {
  try {
    const raw = await fsPromises.readFile(getPublishSettingsPath(), "utf8");
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    return {};
  }
}

async function writePublishSettings(settings) {
  const safeSettings = settings && typeof settings === "object" ? settings : {};
  const filePath = getPublishSettingsPath();
  await fsPromises.mkdir(path.dirname(filePath), { recursive: true });
  await fsPromises.writeFile(filePath, `${JSON.stringify(safeSettings, null, 2)}\n`, "utf8");
}

function getPublishOutputDirectorySettingsKey(publishTarget = "game") {
  return publishTarget === "demo" ? "demoOutputDirectory" : "outputDirectory";
}

async function getRememberedPublishOutputDirectory(publishTarget = "game") {
  const settings = await readPublishSettings();
  if (!settings || typeof settings !== "object") {
    return "";
  }
  const settingsKey = getPublishOutputDirectorySettingsKey(publishTarget);
  const rawPath = typeof settings[settingsKey] === "string" ? settings[settingsKey].trim() : "";
  if (!rawPath) {
    return "";
  }
  return path.resolve(rawPath);
}

async function setRememberedPublishOutputDirectory(outputDirectory, publishTarget = "game") {
  const settings = await readPublishSettings();
  settings[getPublishOutputDirectorySettingsKey(publishTarget)] = path.resolve(String(outputDirectory || ""));
  await writePublishSettings(settings);
}

async function writeRuntimeAppFiles(runtimeAppDirectory, payload) {
  const sourceRoot = __dirname;
  const sourceIndexHtml = await fsPromises.readFile(path.join(sourceRoot, "index.html"), "utf8");
  const sourceStyles = await fsPromises.readFile(path.join(sourceRoot, "styles.css"), "utf8");
  const sourceAppJs = await fsPromises.readFile(path.join(sourceRoot, "app.js"), "utf8");
  const runtimeIndexHtml = injectRuntimeScriptsIntoIndex(sourceIndexHtml);
  const runtimeState = await externalizeDataUrlsInState(payload.state, runtimeAppDirectory);
  const startSelection = chooseRuntimeStartSelection(runtimeState, payload.selectedLevelId);
  runtimeState.selectedLevelId = startSelection.startLevelId || runtimeState.selectedLevelId || "";
  runtimeState.selectedEvidenceId = startSelection.startEvidenceId || runtimeState.selectedEvidenceId || "";
  const runtimeConfig = {
    enabled: true,
    startLevelId: startSelection.startLevelId,
    startEvidenceId: startSelection.startEvidenceId,
    previewSize: RUNTIME_DEFAULT_PREVIEW_SIZE,
  };

  const runtimePackageName = sanitizePackageName(payload.gameName, "deduction-game-runtime");
  const runtimeProductName = sanitizePathSegment(payload.gameName, "Deduction Game");
  const runtimePackageJson = {
    name: runtimePackageName,
    productName: runtimeProductName,
    version: "1.0.0",
    private: true,
    main: "main.js",
  };

  await fsPromises.writeFile(path.join(runtimeAppDirectory, "index.html"), runtimeIndexHtml, "utf8");
  await fsPromises.writeFile(path.join(runtimeAppDirectory, "styles.css"), sourceStyles, "utf8");
  await fsPromises.writeFile(path.join(runtimeAppDirectory, "app.js"), sourceAppJs, "utf8");
  await fsPromises.writeFile(
    path.join(runtimeAppDirectory, "runtime-config.js"),
    `window.__DGE_RUNTIME_CONFIG__ = ${serializeForScript(runtimeConfig)};\n`,
    "utf8"
  );
  await fsPromises.writeFile(
    path.join(runtimeAppDirectory, "game-data.js"),
    `window.__DGE_PUBLISHED_STATE__ = ${serializeForScript(runtimeState)};\n`,
    "utf8"
  );
  await fsPromises.writeFile(
    path.join(runtimeAppDirectory, "package.json"),
    `${JSON.stringify(runtimePackageJson, null, 2)}\n`,
    "utf8"
  );
  await fsPromises.writeFile(path.join(runtimeAppDirectory, "runtime-preload.js"), createRuntimePreloadScript(), "utf8");
  await fsPromises.writeFile(path.join(runtimeAppDirectory, "main.js"), createRuntimeMainScript(runtimeProductName), "utf8");
}

function createRuntimeMainScript(runtimeProductName = "Deduction Game") {
  const runtimeAppName = sanitizePathSegment(runtimeProductName, "Deduction Game");
  const runtimeAppUserModelId = `deductiongame.${sanitizePackageName(runtimeProductName, "deduction-game-runtime")}`;
  return `"use strict";

const path = require("node:path");
const { app, BrowserWindow, Menu, ipcMain } = require("electron");
const IPC_CHANNEL_SET_FULLSCREEN = "deduction-runtime:set-fullscreen";
const IPC_CHANNEL_GET_FULLSCREEN = "deduction-runtime:get-fullscreen";
const IPC_CHANNEL_QUIT_TO_DESKTOP = "deduction-runtime:quit-to-desktop";
const RUNTIME_APP_NAME = ${JSON.stringify(runtimeAppName)};
const RUNTIME_APP_USER_MODEL_ID = ${JSON.stringify(runtimeAppUserModelId)};
let gameWindow = null;

function getCurrentFullscreenValue() {
  return Boolean(gameWindow && !gameWindow.isDestroyed() && gameWindow.isFullScreen());
}

function setGameWindowFullscreen(nextValue) {
  if (!gameWindow || gameWindow.isDestroyed()) {
    return {
      ok: false,
      fullscreen: Boolean(nextValue),
      message: "Game window is not available.",
    };
  }
  const shouldFullscreen = Boolean(nextValue);
  gameWindow.setFullScreen(shouldFullscreen);
  if (!shouldFullscreen) {
    const targetWidth = 1600;
    const targetHeight = 900;
    gameWindow.setSize(targetWidth, targetHeight);
    gameWindow.center();
  }
  return {
    ok: true,
    fullscreen: gameWindow.isFullScreen(),
  };
}

function registerRuntimeIpcHandlers() {
  ipcMain.handle(IPC_CHANNEL_SET_FULLSCREEN, (_event, enabled) => {
    try {
      return setGameWindowFullscreen(Boolean(enabled));
    } catch (error) {
      return {
        ok: false,
        fullscreen: getCurrentFullscreenValue(),
        message: error && error.message ? String(error.message) : "Failed to change fullscreen mode.",
      };
    }
  });
  ipcMain.handle(IPC_CHANNEL_GET_FULLSCREEN, () => {
    return {
      ok: true,
      fullscreen: getCurrentFullscreenValue(),
    };
  });
  ipcMain.handle(IPC_CHANNEL_QUIT_TO_DESKTOP, () => {
    app.quit();
    return { ok: true };
  });
}

function createGameWindow() {
  const window = new BrowserWindow({
    show: false,
    fullscreen: true,
    autoHideMenuBar: true,
    backgroundColor: "#000000",
    webPreferences: {
      preload: path.join(__dirname, "runtime-preload.js"),
      contextIsolation: true,
      sandbox: false,
      nodeIntegration: false,
    },
  });
  gameWindow = window;

  Menu.setApplicationMenu(null);
  window.loadFile(path.join(__dirname, "index.html"));
  window.once("ready-to-show", () => {
    window.show();
    setGameWindowFullscreen(true);
  });
  window.on("closed", () => {
    if (gameWindow === window) {
      gameWindow = null;
    }
  });
}

app.whenReady().then(() => {
  app.setName(RUNTIME_APP_NAME);
  if (process.platform === "win32" && typeof app.setAppUserModelId === "function") {
    app.setAppUserModelId(RUNTIME_APP_USER_MODEL_ID);
  }
  registerRuntimeIpcHandlers();
  createGameWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createGameWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
`;
}

function createRuntimePreloadScript() {
  return `"use strict";

const { contextBridge, ipcRenderer } = require("electron");
const IPC_CHANNEL_SET_FULLSCREEN = "deduction-runtime:set-fullscreen";
const IPC_CHANNEL_GET_FULLSCREEN = "deduction-runtime:get-fullscreen";
const IPC_CHANNEL_QUIT_TO_DESKTOP = "deduction-runtime:quit-to-desktop";

contextBridge.exposeInMainWorld("deductionRuntimeHost", {
  setFullscreen(enabled) {
    return ipcRenderer.invoke(IPC_CHANNEL_SET_FULLSCREEN, Boolean(enabled));
  },
  getFullscreen() {
    return ipcRenderer.invoke(IPC_CHANNEL_GET_FULLSCREEN);
  },
  quitToDesktop() {
    return ipcRenderer.invoke(IPC_CHANNEL_QUIT_TO_DESKTOP);
  },
});
`;
}

function injectRuntimeScriptsIntoIndex(indexHtml) {
  const runtimeHtml = addRuntimeModeClassToBody(indexHtml);
  const runtimeScriptMarkup = [
    '<script src="runtime-config.js"></script>',
    createRuntimeLoadingBootstrapScript(),
  ].join("\n  ");
  if (runtimeHtml.includes('<script src="app.js"></script>')) {
    return runtimeHtml.replace('<script src="app.js"></script>', runtimeScriptMarkup);
  }
  return `${runtimeHtml}\n${runtimeScriptMarkup}\n`;
}

function createRuntimeLoadingBootstrapScript() {
  return `<script>
(function bootstrapDeductionRuntimeLoadingScreen() {
  "use strict";
  var CANONICAL_WIDTH = 1920;
  var CANONICAL_HEIGHT = 1080;
  var modal = document.getElementById("level-preview-modal");
  var canvas = document.getElementById("level-preview-stage-canvas");
  var resizeHandler = null;
  var stopped = false;

  function getContext() {
    return canvas && typeof canvas.getContext === "function" ? canvas.getContext("2d") : null;
  }

  function syncPresentationSize() {
    if (!canvas) {
      return;
    }
    var container = canvas.parentElement;
    var rect = container && typeof container.getBoundingClientRect === "function"
      ? container.getBoundingClientRect()
      : { width: window.innerWidth || CANONICAL_WIDTH, height: window.innerHeight || CANONICAL_HEIGHT };
    var availableWidth = Math.max(1, Number(rect.width) || CANONICAL_WIDTH);
    var availableHeight = Math.max(1, Number(rect.height) || CANONICAL_HEIGHT);
    var scale = Math.min(availableWidth / CANONICAL_WIDTH, availableHeight / CANONICAL_HEIGHT);
    canvas.style.width = Math.max(1, Math.floor(CANONICAL_WIDTH * scale)) + "px";
    canvas.style.height = Math.max(1, Math.floor(CANONICAL_HEIGHT * scale)) + "px";
  }

  function makeTextBitmap(text, width, height, fontSize, color) {
    var bitmap = document.createElement("canvas");
    bitmap.width = Math.max(1, Math.round(width));
    bitmap.height = Math.max(1, Math.round(height));
    var context = bitmap.getContext("2d");
    if (!context) {
      return null;
    }
    context.clearRect(0, 0, bitmap.width, bitmap.height);
    context.font = Math.max(8, Math.round(fontSize)) + "px VT323, Consolas, monospace";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = color || "#69ffd7";
    context.shadowColor = "rgba(105, 255, 215, 0.58)";
    context.shadowBlur = Math.max(6, Math.round(fontSize * 0.22));
    context.fillText(String(text || ""), bitmap.width / 2, bitmap.height / 2);
    context.shadowColor = "rgba(105, 255, 215, 0.22)";
    context.shadowBlur = Math.max(10, Math.round(fontSize * 0.46));
    context.fillText(String(text || ""), bitmap.width / 2, bitmap.height / 2);
    return bitmap;
  }

  function drawBitmapText(context, text, x, y, width, height, fontSize, color) {
    var bitmap = makeTextBitmap(text, width, height, fontSize, color);
    if (bitmap) {
      context.drawImage(bitmap, x, y, width, height);
    }
  }

  function drawLoadingFrame(message) {
    var context = getContext();
    if (!context || !canvas) {
      return;
    }
    if (canvas.width !== CANONICAL_WIDTH || canvas.height !== CANONICAL_HEIGHT) {
      canvas.width = CANONICAL_WIDTH;
      canvas.height = CANONICAL_HEIGHT;
    }
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    context.clearRect(0, 0, CANONICAL_WIDTH, CANONICAL_HEIGHT);
    context.fillStyle = "#050607";
    context.fillRect(0, 0, CANONICAL_WIDTH, CANONICAL_HEIGHT);

    var centerX = CANONICAL_WIDTH / 2;
    var centerY = CANONICAL_HEIGHT / 2;
    context.save();
    context.strokeStyle = "rgba(105, 255, 215, 0.22)";
    context.lineWidth = 2;
    context.strokeRect(centerX - 330, centerY - 106, 660, 212);
    context.strokeStyle = "rgba(179, 79, 50, 0.24)";
    context.strokeRect(centerX - 302, centerY - 78, 604, 156);
    context.fillStyle = "rgba(105, 255, 215, 0.08)";
    context.fillRect(centerX - 268, centerY + 58, 536, 4);
    context.fillStyle = "rgba(105, 255, 215, 0.74)";
    context.fillRect(centerX - 268, centerY + 58, 268, 4);
    context.restore();

    drawBitmapText(context, message || "Loading game...", centerX - 340, centerY - 72, 680, 82, 56, "#69ffd7");
    drawBitmapText(context, "Preparing case files", centerX - 260, centerY + 8, 520, 44, 30, "#d9fff6");
  }

  function show(message) {
    if (!modal || !canvas) {
      return;
    }
    stopped = false;
    modal.classList.remove("hidden");
    canvas.classList.remove("hidden");
    syncPresentationSize();
    drawLoadingFrame(message);
    resizeHandler = function handleRuntimeLoadingResize() {
      if (!stopped) {
        syncPresentationSize();
      }
    };
    window.addEventListener("resize", resizeHandler);
  }

  function stop() {
    stopped = true;
    if (resizeHandler) {
      window.removeEventListener("resize", resizeHandler);
      resizeHandler = null;
    }
  }

  function loadScript(src) {
    return new Promise(function loadRuntimeScript(resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.onload = resolve;
      script.onerror = function onRuntimeScriptError() {
        reject(new Error("Failed to load " + src));
      };
      document.body.appendChild(script);
    });
  }

  function startRuntimeScripts() {
    loadScript("game-data.js")
      .then(function loadAppScript() {
        return loadScript("app.js");
      })
      .catch(function handleRuntimeLoadError(error) {
        drawLoadingFrame("Could not load game");
        console.error(error);
      });
  }

  window.__DGE_RUNTIME_LOADING_SCREEN__ = {
    show: show,
    stop: stop,
    draw: drawLoadingFrame
  };
  show("Loading game...");
  window.requestAnimationFrame(function waitForFirstPaint() {
    window.setTimeout(startRuntimeScripts, 0);
  });
})();
</script>`;
}

function addRuntimeModeClassToBody(html) {
  return html.replace(/<body([^>]*)>/i, (fullMatch, attrs = "") => {
    const classMatch = attrs.match(/\sclass=(["'])(.*?)\1/i);
    if (classMatch) {
      const quote = classMatch[1];
      const existingClassList = classMatch[2]
        .split(/\s+/)
        .map((entry) => entry.trim())
        .filter(Boolean);
      if (!existingClassList.includes("runtime-mode")) {
        existingClassList.push("runtime-mode");
      }
      const nextClassAttribute = ` class=${quote}${existingClassList.join(" ")}${quote}`;
      const nextAttrs = attrs.replace(classMatch[0], nextClassAttribute);
      return `<body${nextAttrs}>`;
    }
    return `<body${attrs} class="runtime-mode">`;
  });
}

function serializeForScript(value) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function resolveElectronRuntimeSourceDirectory() {
  const executableDirectory = path.dirname(process.execPath);
  const executableName = path.basename(process.execPath);
  if (
    originalFs.existsSync(path.join(executableDirectory, executableName)) &&
    originalFs.existsSync(path.join(executableDirectory, "resources"))
  ) {
    return executableDirectory;
  }

  const fallbackDirectory = path.join(app.getAppPath(), "node_modules", "electron", "dist");
  if (originalFs.existsSync(path.join(fallbackDirectory, "electron.exe"))) {
    return fallbackDirectory;
  }

  throw new Error("Could not locate Electron runtime files. Install Electron before publishing.");
}

async function copyTrimmedElectronRuntime(sourceRuntimeDirectory, buildDirectory, sourceExecutableName) {
  const rootFiles = new Set([sourceExecutableName, ...ESSENTIAL_ELECTRON_RUNTIME_FILES]);
  for (const fileName of rootFiles) {
    const sourcePath = path.join(sourceRuntimeDirectory, fileName);
    if (!originalFs.existsSync(sourcePath)) {
      continue;
    }
    await originalFsPromises.copyFile(sourcePath, path.join(buildDirectory, fileName));
  }
  await copyTrimmedLocales(sourceRuntimeDirectory, buildDirectory);
  await fsPromises.mkdir(path.join(buildDirectory, "resources"), { recursive: true });
}

async function copyTrimmedLocales(sourceRuntimeDirectory, buildDirectory) {
  const sourceLocalesDirectory = path.join(sourceRuntimeDirectory, "locales");
  if (!originalFs.existsSync(sourceLocalesDirectory)) {
    return;
  }
  const targetLocalesDirectory = path.join(buildDirectory, "locales");
  await fsPromises.mkdir(targetLocalesDirectory, { recursive: true });

  const localeCandidates = buildLocaleCandidates();
  let copiedCount = 0;
  for (const localeFileName of localeCandidates) {
    const sourcePath = path.join(sourceLocalesDirectory, localeFileName);
    if (!originalFs.existsSync(sourcePath)) {
      continue;
    }
    await originalFsPromises.copyFile(sourcePath, path.join(targetLocalesDirectory, localeFileName));
    copiedCount += 1;
  }

  if (copiedCount > 0) {
    return;
  }
  const firstLocale = (await originalFsPromises.readdir(sourceLocalesDirectory))
    .filter((entry) => entry.toLowerCase().endsWith(".pak"))
    .sort()[0];
  if (firstLocale) {
    await originalFsPromises.copyFile(
      path.join(sourceLocalesDirectory, firstLocale),
      path.join(targetLocalesDirectory, firstLocale)
    );
  }
}

function buildLocaleCandidates() {
  const candidates = new Set(["en-US.pak", "en-GB.pak"]);
  const appLocale = String(app.getLocale() || "").trim();
  if (appLocale) {
    candidates.add(`${appLocale}.pak`);
    const localePrefix = appLocale.split("-")[0];
    if (localePrefix) {
      candidates.add(`${localePrefix}.pak`);
    }
  }
  return Array.from(candidates);
}

async function externalizeDataUrlsInState(state, runtimeAppDirectory) {
  const assetsDirectory = path.join(runtimeAppDirectory, "assets");
  await fsPromises.mkdir(assetsDirectory, { recursive: true });
  const dataUrlCache = new Map();

  async function convertValue(value) {
    if (typeof value === "string") {
      return externalizeDataUrlString(value, assetsDirectory, dataUrlCache);
    }
    if (Array.isArray(value)) {
      const nextArray = [];
      for (const entry of value) {
        nextArray.push(await convertValue(entry));
      }
      return nextArray;
    }
    if (value && typeof value === "object") {
      const nextObject = {};
      for (const [key, entry] of Object.entries(value)) {
        nextObject[key] = await convertValue(entry);
      }
      return nextObject;
    }
    return value;
  }

  return convertValue(state);
}

function chooseRuntimeStartSelection(state, preferredLevelId = "") {
  const levels = Array.isArray(state && state.levels) ? state.levels.filter(Boolean) : [];
  const levelHasEvidence = (level) =>
    Boolean(
      level &&
        Array.isArray(level.evidence) &&
        level.evidence.some((entry) => Boolean(entry && entry.sourceImage))
    );
  const getFirstEvidenceId = (level) => {
    if (!level || !Array.isArray(level.evidence)) {
      return "";
    }
    const evidence = level.evidence.find((entry) => Boolean(entry && entry.id && entry.sourceImage));
    return evidence ? String(evidence.id) : "";
  };

  const preferredId = typeof preferredLevelId === "string" ? preferredLevelId.trim() : "";
  const preferredLevel = preferredId
    ? levels.find((level) => level && String(level.id || "") === preferredId) || null
    : null;
  const firstLevelWithEvidence = levels.find((level) => levelHasEvidence(level)) || null;
  const firstLevel = levels.find((level) => Boolean(level && level.id)) || null;

  let startLevel = null;
  if (preferredLevel && levelHasEvidence(preferredLevel)) {
    startLevel = preferredLevel;
  } else if (firstLevelWithEvidence) {
    startLevel = firstLevelWithEvidence;
  } else if (preferredLevel) {
    startLevel = preferredLevel;
  } else {
    startLevel = firstLevel;
  }

  return {
    startLevelId: startLevel && startLevel.id ? String(startLevel.id) : "",
    startEvidenceId: getFirstEvidenceId(startLevel),
  };
}

async function externalizeDataUrlString(value, assetsDirectory, dataUrlCache) {
  if (!value || typeof value !== "string" || !value.startsWith("data:")) {
    return value;
  }
  const cached = dataUrlCache.get(value);
  if (cached) {
    return cached;
  }

  const parsed = parseDataUrl(value);
  if (!parsed) {
    return value;
  }

  const extension = extensionForMimeType(parsed.mimeType);
  const hash = crypto.createHash("sha1").update(parsed.buffer).digest("hex");
  const fileName = `${hash}${extension}`;
  const relativePath = `assets/${fileName}`;
  const assetPath = path.join(assetsDirectory, fileName);
  if (!originalFs.existsSync(assetPath)) {
    await originalFsPromises.writeFile(assetPath, parsed.buffer);
  }
  dataUrlCache.set(value, relativePath);
  return relativePath;
}

function parseDataUrl(dataUrl) {
  const commaIndex = dataUrl.indexOf(",");
  if (commaIndex < 0) {
    return null;
  }
  const metadata = dataUrl.slice(5, commaIndex);
  const rawPayload = dataUrl.slice(commaIndex + 1);
  const metadataParts = metadata.split(";").filter(Boolean);
  let mimeType = "application/octet-stream";
  let isBase64 = false;

  if (metadataParts.length && !metadataParts[0].includes("=")) {
    mimeType = metadataParts.shift() || mimeType;
  }
  for (const part of metadataParts) {
    if (part.toLowerCase() === "base64") {
      isBase64 = true;
    }
  }

  try {
    const buffer = isBase64
      ? Buffer.from(rawPayload, "base64")
      : Buffer.from(decodeURIComponent(rawPayload), "utf8");
    return {
      mimeType: String(mimeType || "application/octet-stream").toLowerCase(),
      buffer,
    };
  } catch (error) {
    return null;
  }
}

function extensionForMimeType(mimeType) {
  const known = {
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/webp": ".webp",
    "image/gif": ".gif",
    "image/svg+xml": ".svg",
    "audio/mpeg": ".mp3",
    "audio/mp3": ".mp3",
    "audio/wav": ".wav",
    "audio/x-wav": ".wav",
    "audio/ogg": ".ogg",
    "audio/webm": ".webm",
    "application/json": ".json",
    "text/plain": ".txt",
  };
  return known[mimeType] || ".bin";
}

function sanitizePathSegment(rawName, fallback) {
  const base = String(rawName || "").trim();
  const sanitized = base
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return sanitized || fallback;
}

function sanitizePackageName(rawName, fallback) {
  const base = String(rawName || "").trim().toLowerCase();
  const sanitized = base
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^[._-]+|[._-]+$/g, "")
    .replace(/-+/g, "-");
  return sanitized || fallback;
}

function isPathInsideOrEqual(targetPath, parentPath) {
  const resolvedTargetPath = path.resolve(targetPath);
  const resolvedParentPath = path.resolve(parentPath);
  const relativePath = path.relative(resolvedParentPath, resolvedTargetPath);
  return !relativePath || (!relativePath.startsWith("..") && !path.isAbsolute(relativePath));
}

function assertSafePublishOutputDirectory(outputDirectory, sourceRuntimeDirectory) {
  const resolvedOutputDirectory = path.resolve(outputDirectory);
  const driveRoot = path.parse(resolvedOutputDirectory).root;
  if (pathsAreEqual(resolvedOutputDirectory, driveRoot)) {
    throw new Error("Choose a dedicated output folder, not a drive root.");
  }
  if (isPathInsideOrEqual(resolvedOutputDirectory, sourceRuntimeDirectory)) {
    throw new Error("Output folder cannot be inside the Electron runtime directory.");
  }
}

function pathsAreEqual(pathA, pathB) {
  const resolvedA = path.resolve(pathA);
  const resolvedB = path.resolve(pathB);
  if (process.platform === "win32") {
    return resolvedA.toLowerCase() === resolvedB.toLowerCase();
  }
  return resolvedA === resolvedB;
}
