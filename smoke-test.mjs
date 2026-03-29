import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const outputDir = path.join(process.cwd(), "output", "smoke");
fs.mkdirSync(outputDir, { recursive: true });

const evidencePath = "C:/Users/Teko/color.png";
const dialogPath = "C:/Users/Teko/color.jpg";
if (!fs.existsSync(evidencePath) || !fs.existsSync(dialogPath)) {
  throw new Error("Missing sample image files for smoke test.");
}

const fileUrl = `file:///${path.join(process.cwd(), "index.html").replace(/\\/g, "/")}`;
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

async function readLatestPersistedState() {
  return page.evaluate(async () => {
    if (typeof window.get_editor_state_snapshot === "function") {
      return window.get_editor_state_snapshot();
    }

    const STORAGE_KEY = "deduction_editor_state_v1";
    const DB_NAME = "deduction_editor_db";
    const DB_VERSION = 1;
    const DB_STORE = "autosaves";
    const DB_STATE_KEY = "editor_state_v1";

    const readLocalStorageRecord = () => {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return null;
      }
      try {
        const parsed = JSON.parse(raw);
        return {
          updatedAt: Number(parsed.__updatedAt) || 0,
          state: parsed,
        };
      } catch (error) {
        return null;
      }
    };

    const readIndexedDbRecord = async () => {
      if (!("indexedDB" in window)) {
        return null;
      }
      try {
        const db = await new Promise((resolve, reject) => {
          const request = indexedDB.open(DB_NAME, DB_VERSION);
          request.onupgradeneeded = () => {
            const nextDb = request.result;
            if (!nextDb.objectStoreNames.contains(DB_STORE)) {
              nextDb.createObjectStore(DB_STORE);
            }
          };
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => reject(request.error || new Error("Could not open IndexedDB."));
        });

        const record = await new Promise((resolve, reject) => {
          const tx = db.transaction(DB_STORE, "readonly");
          tx.onabort = () => reject(tx.error || new Error("IndexedDB read aborted."));
          tx.onerror = () => reject(tx.error || new Error("IndexedDB read failed."));
          const request = tx.objectStore(DB_STORE).get(DB_STATE_KEY);
          request.onsuccess = () => resolve(request.result || null);
          request.onerror = () => reject(request.error || new Error("IndexedDB get failed."));
        });

        db.close();

        if (!record || typeof record !== "object" || !record.state) {
          return null;
        }

        return {
          updatedAt: Number(record.updatedAt) || 0,
          state: record.state,
        };
      } catch (error) {
        return null;
      }
    };

    const localRecord = readLocalStorageRecord();
    const indexedDbRecord = await readIndexedDbRecord();
    if (indexedDbRecord && (!localRecord || indexedDbRecord.updatedAt >= localRecord.updatedAt)) {
      return indexedDbRecord.state;
    }
    return localRecord ? localRecord.state : {};
  });
}

const consoleErrors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") {
    consoleErrors.push(msg.text());
  }
});
page.on("pageerror", (err) => {
  consoleErrors.push(String(err));
});

await page.goto(fileUrl, { waitUntil: "domcontentloaded" });
await page.waitForTimeout(250);
await page.evaluate(
  () =>
    new Promise((resolve) => {
      localStorage.clear();
      if (!("indexedDB" in window)) {
        resolve(true);
        return;
      }
      const request = indexedDB.deleteDatabase("deduction_editor_db");
      request.onsuccess = () => resolve(true);
      request.onerror = () => resolve(false);
      request.onblocked = () => resolve(false);
    })
);
await page.reload({ waitUntil: "domcontentloaded" });
await page.waitForTimeout(250);

await page.setInputFiles("#evidence-upload-input", evidencePath);
await page.waitForTimeout(350);
await page.click("#sidebar-tab-inventory-images");
await page.waitForTimeout(90);
await page.setInputFiles("#inventory-library-upload-input", evidencePath);
await page.waitForTimeout(170);
const inventoryLibraryCount = await page.evaluate(
  () => document.querySelectorAll("#inventory-library-list .inventory-library-image").length
);
if (inventoryLibraryCount < 1) {
  throw new Error("Expected at least one inventory image in the global inventory library.");
}
await page.click("#sidebar-tab-computer-use");
await page.waitForTimeout(90);
await page.setInputFiles("#interface-library-upload-input", dialogPath);
await page.waitForTimeout(170);
const interfaceLibraryCount = await page.evaluate(
  () => document.querySelectorAll("#interface-library-list .computer-interface-image").length
);
if (interfaceLibraryCount < 1) {
  throw new Error("Expected at least one computer use image in the global library.");
}
await page.click("#sidebar-tab-levels");
await page.waitForTimeout(90);
await page.waitForTimeout(240);
await page.click("#evidence-list button[data-evidence-id]");
await page.waitForTimeout(80);

const canvas = page.locator("#evidence-canvas");
await canvas.scrollIntoViewIfNeeded();
const box = await canvas.boundingBox();
if (!box) {
  throw new Error("Could not find evidence canvas bounds.");
}

const clickX = box.x + box.width / 2;
const clickY = box.y + box.height / 2;
await page.mouse.click(clickX, clickY);
await page.waitForTimeout(120);

const stateAfterCreate = await readLatestPersistedState();
const hotspotGeometry = await page.evaluate((raw) => {
  const level = Array.isArray(raw.levels) ? raw.levels[0] : null;
  const evidence = level && Array.isArray(level.evidence) ? level.evidence[0] : null;
  const hotspot = evidence && Array.isArray(evidence.hotspots) ? evidence.hotspots[0] : null;
  const canvas = document.getElementById("evidence-canvas");
  if (!evidence || !hotspot || !canvas) {
    return null;
  }

  const rect = canvas.getBoundingClientRect();
  const padding = 20;
  const availableWidth = rect.width - padding * 2;
  const availableHeight = rect.height - padding * 2;
  const scale = Math.min(availableWidth / evidence.width, availableHeight / evidence.height);
  const drawWidth = evidence.width * scale;
  const drawHeight = evidence.height * scale;
  const drawX = (rect.width - drawWidth) / 2;
  const drawY = (rect.height - drawHeight) / 2;
  const centerX = rect.left + drawX + hotspot.x * scale;
  const centerY = rect.top + drawY + hotspot.y * scale;
  const radiusPx = Math.max(4, hotspot.radius * scale);
  return {
    centerX,
    centerY,
    resizeX: centerX + radiusPx,
    resizeY: centerY,
    editX: centerX + Math.cos(-Math.PI / 4) * radiusPx,
    editY: centerY + Math.sin(-Math.PI / 4) * radiusPx,
    deleteX: centerX + Math.cos((-3 * Math.PI) / 4) * radiusPx,
    deleteY: centerY + Math.sin((-3 * Math.PI) / 4) * radiusPx,
  };
}, stateAfterCreate);

if (!hotspotGeometry) {
  throw new Error("Could not compute newly created hotspot geometry.");
}

await page.mouse.move(hotspotGeometry.centerX, hotspotGeometry.centerY);
await page.mouse.down();
await page.mouse.move(hotspotGeometry.centerX + 54, hotspotGeometry.centerY + 28);
await page.mouse.up();
await page.waitForTimeout(120);

const stateAfterMove = await readLatestPersistedState();
const hotspotHandlesAfterMove = await page.evaluate((raw) => {
  const level = Array.isArray(raw.levels) ? raw.levels[0] : null;
  const evidence = level && Array.isArray(level.evidence) ? level.evidence[0] : null;
  const hotspot = evidence && Array.isArray(evidence.hotspots) ? evidence.hotspots[0] : null;
  const canvas = document.getElementById("evidence-canvas");
  if (!evidence || !hotspot || !canvas) {
    return null;
  }

  const rect = canvas.getBoundingClientRect();
  const padding = 20;
  const availableWidth = rect.width - padding * 2;
  const availableHeight = rect.height - padding * 2;
  const scale = Math.min(availableWidth / evidence.width, availableHeight / evidence.height);
  const drawWidth = evidence.width * scale;
  const drawHeight = evidence.height * scale;
  const drawX = (rect.width - drawWidth) / 2;
  const drawY = (rect.height - drawHeight) / 2;
  const centerX = rect.left + drawX + hotspot.x * scale;
  const centerY = rect.top + drawY + hotspot.y * scale;
  const radiusPx = Math.max(4, hotspot.radius * scale);
  return {
    centerX,
    centerY,
    resizeX: centerX + radiusPx,
    resizeY: centerY,
    editX: centerX + Math.cos(-Math.PI / 4) * radiusPx,
    editY: centerY + Math.sin(-Math.PI / 4) * radiusPx,
    deleteX: centerX + Math.cos((-3 * Math.PI) / 4) * radiusPx,
    deleteY: centerY + Math.sin((-3 * Math.PI) / 4) * radiusPx,
  };
}, stateAfterMove);

if (!hotspotHandlesAfterMove) {
  throw new Error("Could not compute hotspot handle geometry after move.");
}

await page.mouse.move(hotspotHandlesAfterMove.resizeX, hotspotHandlesAfterMove.resizeY);
await page.mouse.down();
await page.mouse.move(hotspotHandlesAfterMove.resizeX + 48, hotspotHandlesAfterMove.resizeY);
await page.mouse.up();
await page.waitForTimeout(120);

const stateAfterResize = await readLatestPersistedState();
const hotspotHandlesAfterResize = await page.evaluate((raw) => {
  const level = Array.isArray(raw.levels) ? raw.levels[0] : null;
  const evidence = level && Array.isArray(level.evidence) ? level.evidence[0] : null;
  const hotspot = evidence && Array.isArray(evidence.hotspots) ? evidence.hotspots[0] : null;
  const canvas = document.getElementById("evidence-canvas");
  if (!evidence || !hotspot || !canvas) {
    return null;
  }

  const rect = canvas.getBoundingClientRect();
  const padding = 20;
  const availableWidth = rect.width - padding * 2;
  const availableHeight = rect.height - padding * 2;
  const scale = Math.min(availableWidth / evidence.width, availableHeight / evidence.height);
  const drawWidth = evidence.width * scale;
  const drawHeight = evidence.height * scale;
  const drawX = (rect.width - drawWidth) / 2;
  const drawY = (rect.height - drawHeight) / 2;
  const centerX = rect.left + drawX + hotspot.x * scale;
  const centerY = rect.top + drawY + hotspot.y * scale;
  const radiusPx = Math.max(4, hotspot.radius * scale);
  return {
    centerX,
    centerY,
    editX: centerX + Math.cos(-Math.PI / 4) * radiusPx,
    editY: centerY + Math.sin(-Math.PI / 4) * radiusPx,
    deleteX: centerX + Math.cos((-3 * Math.PI) / 4) * radiusPx,
    deleteY: centerY + Math.sin((-3 * Math.PI) / 4) * radiusPx,
  };
}, stateAfterResize);

if (!hotspotHandlesAfterResize) {
  throw new Error("Could not compute hotspot handle geometry after resize.");
}

let sawDeleteConfirm = false;
page.once("dialog", async (dialog) => {
  sawDeleteConfirm = dialog.message().includes("Delete this hotspot?");
  await dialog.dismiss();
});
await page.mouse.click(hotspotHandlesAfterResize.deleteX, hotspotHandlesAfterResize.deleteY);
await page.waitForTimeout(140);
if (!sawDeleteConfirm) {
  throw new Error("Delete handle did not trigger confirmation dialog.");
}
const stateAfterDeleteDismiss = await readLatestPersistedState();
const levelAfterDeleteDismiss = Array.isArray(stateAfterDeleteDismiss.levels)
  ? stateAfterDeleteDismiss.levels[0]
  : null;
const evidenceAfterDeleteDismiss =
  levelAfterDeleteDismiss && Array.isArray(levelAfterDeleteDismiss.evidence) ? levelAfterDeleteDismiss.evidence[0] : null;
const hotspotCountAfterDeleteDismiss =
  evidenceAfterDeleteDismiss && Array.isArray(evidenceAfterDeleteDismiss.hotspots)
    ? evidenceAfterDeleteDismiss.hotspots.length
    : 0;
if (hotspotCountAfterDeleteDismiss < 1) {
  throw new Error("Hotspot should remain after dismissing delete confirmation.");
}

await page.evaluate(() => {
  if (typeof window.openHotspotEditorModal === "function") {
    window.openHotspotEditorModal();
  }
});
await page.waitForFunction(() => {
  const modal = document.getElementById("hotspot-editor-modal");
  return Boolean(modal) && !modal.classList.contains("hidden");
});

await page.selectOption("#hotspot-type-select", "closeup");
await page.waitForTimeout(80);
await page.setInputFiles("#dialog-image-input", dialogPath);
await page.waitForTimeout(120);

await page.selectOption("#hotspot-type-select", "inventory");
await page.waitForTimeout(100);
const inventoryAssignControls = await page.evaluate(() => {
  const uploadInput = document.getElementById("inventory-items-input");
  const assignSelect = document.getElementById("inventory-library-select");
  const assignButton = document.getElementById("assign-inventory-item-btn");
  return {
    uploadInputRemoved: !uploadInput,
    assignSelectEnabled: Boolean(assignSelect) && !assignSelect.disabled,
    assignButtonEnabled: Boolean(assignButton) && !assignButton.disabled,
  };
});
if (
  !inventoryAssignControls.uploadInputRemoved ||
  !inventoryAssignControls.assignSelectEnabled ||
  !inventoryAssignControls.assignButtonEnabled
) {
  throw new Error(`Inventory assign controls unavailable: ${JSON.stringify(inventoryAssignControls)}`);
}
const assignableInventoryImageId = await page.evaluate(() => {
  const select = document.getElementById("inventory-library-select");
  if (!select) {
    return "";
  }
  const firstOptionWithValue = Array.from(select.options).find((option) => option.value);
  return firstOptionWithValue ? firstOptionWithValue.value : "";
});
if (!assignableInventoryImageId) {
  throw new Error("Expected at least one saved inventory image option for hotspot assignment.");
}
await page.selectOption("#inventory-library-select", assignableInventoryImageId);
await page.click("#assign-inventory-item-btn");
await page.waitForTimeout(140);
await page.locator('#inventory-item-list input[data-toggle-interface-item-id]').first().check();
await page.waitForTimeout(80);
const assignableInventoryInterfaceId = await page.evaluate(() => {
  const select = document.querySelector('#inventory-item-list select[data-interface-library-select-item-id]');
  if (!select) {
    return "";
  }
  const firstOptionWithValue = Array.from(select.options).find((option) => option.value);
  return firstOptionWithValue ? firstOptionWithValue.value : "";
});
if (!assignableInventoryInterfaceId) {
  throw new Error("Expected at least one saved interface image option for inventory item assignment.");
}
await page.selectOption(
  '#inventory-item-list select[data-interface-library-select-item-id]',
  assignableInventoryInterfaceId
);
await page.click('#inventory-item-list button[data-assign-interface-item-id]');
await page.waitForTimeout(140);
const inventoryInterfaceUi = await page.evaluate(() => {
  const toggles = Array.from(document.querySelectorAll('#inventory-item-list input[data-toggle-interface-item-id]'));
  const checkedCount = toggles.filter((input) => input.checked).length;
  const interfaceImageRows = document.querySelectorAll("#inventory-item-list .inventory-interface-image").length;
  return {
    checkedCount,
    interfaceImageRows,
  };
});
if (inventoryInterfaceUi.checkedCount < 1 || inventoryInterfaceUi.interfaceImageRows < 1) {
  throw new Error(`Inventory computer-interface UI flow failed: ${JSON.stringify(inventoryInterfaceUi)}`);
}
const inventoryDialogControls = await page.evaluate(() => {
  const label = document.getElementById("dialog-image-label");
  const input = document.getElementById("dialog-image-input");
  const previewShell = document.getElementById("dialog-preview-shell");
  return {
    labelHidden: Boolean(label) && getComputedStyle(label).display === "none",
    inputHidden: Boolean(input) && getComputedStyle(input).display === "none",
    shellHidden: Boolean(previewShell) && getComputedStyle(previewShell).display === "none",
  };
});
if (!inventoryDialogControls.labelHidden || !inventoryDialogControls.inputHidden || !inventoryDialogControls.shellHidden) {
  throw new Error("Inventory hotspots should hide dialog background controls.");
}

await page.selectOption("#hotspot-type-select", "computer");
await page.waitForTimeout(80);
const computerInterfaceControls = await page.evaluate(() => {
  const dialogLabel = document.getElementById("dialog-image-label");
  const dialogInput = document.getElementById("dialog-image-input");
  const dialogPreviewShell = document.getElementById("dialog-preview-shell");
  const section = document.getElementById("computer-interface-images-section");
  const input = document.getElementById("computer-interface-images-input");
  const assignSelect = document.getElementById("computer-interface-library-select");
  const assignButton = document.getElementById("assign-computer-interface-btn");
  return {
    dialogLabelHidden: Boolean(dialogLabel) && getComputedStyle(dialogLabel).display === "none",
    dialogInputHidden: Boolean(dialogInput) && getComputedStyle(dialogInput).display === "none",
    dialogPreviewHidden: Boolean(dialogPreviewShell) && getComputedStyle(dialogPreviewShell).display === "none",
    sectionVisible: Boolean(section) && getComputedStyle(section).display !== "none",
    uploadInputRemoved: !input,
    assignSelectEnabled: Boolean(assignSelect) && !assignSelect.disabled,
    assignButtonEnabled: Boolean(assignButton) && !assignButton.disabled,
  };
});
if (
  !computerInterfaceControls.dialogLabelHidden ||
  !computerInterfaceControls.dialogInputHidden ||
  !computerInterfaceControls.dialogPreviewHidden ||
  !computerInterfaceControls.sectionVisible ||
  !computerInterfaceControls.uploadInputRemoved ||
  !computerInterfaceControls.assignSelectEnabled ||
  !computerInterfaceControls.assignButtonEnabled
) {
  throw new Error(`Computer interface controls unavailable: ${JSON.stringify(computerInterfaceControls)}`);
}
const assignableComputerInterfaceId = await page.evaluate(() => {
  const select = document.getElementById("computer-interface-library-select");
  if (!select) {
    return "";
  }
  const firstOptionWithValue = Array.from(select.options).find((option) => option.value);
  return firstOptionWithValue ? firstOptionWithValue.value : "";
});
if (!assignableComputerInterfaceId) {
  throw new Error("Expected at least one saved interface image to assign to a computer hotspot.");
}
await page.selectOption("#computer-interface-library-select", assignableComputerInterfaceId);
await page.click("#assign-computer-interface-btn");
await page.waitForTimeout(140);
const computerHotspotInterfaceState = await page.evaluate(() => {
  if (typeof window.render_game_to_text !== "function") {
    return { assignedCount: 0, libraryCount: 0 };
  }
  const parsed = JSON.parse(window.render_game_to_text());
  return {
    assignedCount: Number(parsed.selection?.computerHotspotInterfaceImagesOnHotspot || 0),
    libraryCount: Number(parsed.selection?.interfaceImageLibraryCount || 0),
  };
});
const computerInterfaceListRows = await page.evaluate(
  () => document.querySelectorAll("#computer-interface-image-list .computer-interface-image").length
);
if (
  computerHotspotInterfaceState.assignedCount < 1 ||
  computerHotspotInterfaceState.libraryCount < 1 ||
  computerInterfaceListRows < 1
) {
  throw new Error(
    `Computer hotspot interface assignment failed: state=${JSON.stringify(
      computerHotspotInterfaceState
    )}, uiRows=${computerInterfaceListRows}`
  );
}
await page.click("#close-hotspot-editor-btn");
await page.waitForFunction(() => {
  const modal = document.getElementById("hotspot-editor-modal");
  return Boolean(modal) && modal.classList.contains("hidden");
});
await page.click("#sidebar-tab-computer-use");
await page.waitForTimeout(80);
await page.click('#interface-library-list button[data-edit-library-interface-id]');
await page.waitForFunction(() => {
  const modal = document.getElementById("computer-interface-rect-modal");
  return Boolean(modal) && !modal.classList.contains("hidden");
});
await page.waitForFunction(() => {
  const hint = document.getElementById("computer-interface-rect-hint");
  return Boolean(hint) && !(hint.textContent || "").includes("Loading");
});
const rectEditorCanvas = page.locator("#computer-interface-rect-canvas");
const rectEditorBounds = await rectEditorCanvas.boundingBox();
if (!rectEditorBounds) {
  throw new Error("Could not find computer interface rectangle editor canvas.");
}
await page.mouse.move(rectEditorBounds.x + rectEditorBounds.width * 0.25, rectEditorBounds.y + rectEditorBounds.height * 0.28);
await page.mouse.down();
await page.mouse.move(rectEditorBounds.x + rectEditorBounds.width * 0.62, rectEditorBounds.y + rectEditorBounds.height * 0.61);
await page.mouse.up();
await page.waitForTimeout(140);
const computerTriggerRectCount = await page.evaluate(() => {
  if (typeof window.render_game_to_text !== "function") {
    return 0;
  }
  const parsed = JSON.parse(window.render_game_to_text());
  return Number(parsed.selection?.computerHotspotInterfaceRectsOnHotspot || 0);
});
if (computerTriggerRectCount < 1) {
  throw new Error(`Computer interface rectangle was not saved. count=${computerTriggerRectCount}`);
}
await page.click("#close-computer-interface-rect-btn");
await page.waitForFunction(() => {
  const modal = document.getElementById("computer-interface-rect-modal");
  return Boolean(modal) && modal.classList.contains("hidden");
});

await page.evaluate(() => {
  if (typeof window.openHotspotEditorModal === "function") {
    window.openHotspotEditorModal();
  }
});
await page.waitForFunction(() => {
  const modal = document.getElementById("hotspot-editor-modal");
  return Boolean(modal) && !modal.classList.contains("hidden");
});

await page.selectOption("#hotspot-type-select", "inventory");
await page.waitForTimeout(100);
const sharedRectSummaryVisible = await page.evaluate(() => {
  const rectMeta = document.querySelector("#inventory-item-list .inventory-interface-image-meta");
  return Boolean(rectMeta) && (rectMeta.textContent || "").includes("Rect x:");
});
if (!sharedRectSummaryVisible) {
  throw new Error("Shared interface rectangle was not reflected on the inventory item assignment.");
}

await page.click("#close-hotspot-editor-btn");
await page.waitForFunction(() => {
  const modal = document.getElementById("hotspot-editor-modal");
  return Boolean(modal) && modal.classList.contains("hidden");
});

await page.click("#preview-toggle-btn");
await page.waitForTimeout(120);
await page.locator("#evidence-canvas").scrollIntoViewIfNeeded();
const stateBeforePreviewClick = await readLatestPersistedState();
const hotspotClick = await page.evaluate((raw) => {
  const level = Array.isArray(raw.levels) ? raw.levels[0] : null;
  const evidence = level && Array.isArray(level.evidence) ? level.evidence[0] : null;
  const hotspot = evidence && Array.isArray(evidence.hotspots) ? evidence.hotspots[0] : null;
  const canvas = document.getElementById("evidence-canvas");
  if (!evidence || !hotspot || !canvas) {
    return null;
  }

  const rect = canvas.getBoundingClientRect();
  const padding = 20;
  const availableWidth = rect.width - padding * 2;
  const availableHeight = rect.height - padding * 2;
  const scale = Math.min(availableWidth / evidence.width, availableHeight / evidence.height);
  const drawWidth = evidence.width * scale;
  const drawHeight = evidence.height * scale;
  const drawX = (rect.width - drawWidth) / 2;
  const drawY = (rect.height - drawHeight) / 2;
  return {
    x: rect.left + drawX + hotspot.x * scale,
    y: rect.top + drawY + hotspot.y * scale,
  };
}, stateBeforePreviewClick);

if (!hotspotClick) {
  throw new Error("Could not compute hotspot click coordinates.");
}
await page.mouse.click(hotspotClick.x, hotspotClick.y);
await page.waitForTimeout(120);

const modalStatus = await page.evaluate(() => {
  const modal = document.getElementById("dialog-modal");
  const modalImg = document.getElementById("dialog-modal-image");
  const message = document.getElementById("dialog-modal-message");
  const inventoryItems = document.querySelectorAll(
    '#dialog-modal-inventory-list button[data-preview-inventory-item-id]'
  ).length;
  const computerInventoryItems = document.querySelectorAll(
    '#dialog-modal-inventory-list button[data-preview-computer-item="true"]'
  ).length;
  return {
    modalVisible: modal ? !modal.classList.contains("hidden") : false,
    imageVisible:
      modalImg ? getComputedStyle(modalImg).display !== "none" && Boolean(modalImg.getAttribute("src")) : false,
    messageText: message ? message.textContent || "" : "",
    inventoryItems,
    computerInventoryItems,
  };
});

if (!modalStatus.modalVisible) {
  throw new Error("Dialog modal did not open when hotspot was clicked in preview mode.");
}
if (modalStatus.inventoryItems < 1 || modalStatus.computerInventoryItems < 1) {
  throw new Error(`Inventory hotspot did not show selectable inventory items: ${JSON.stringify(modalStatus)}`);
}

await page.click('#dialog-modal-inventory-list button[data-preview-computer-item="true"]');
await page.waitForTimeout(140);
const computerInventoryPreviewStatus = await page.evaluate(() => {
  const modalImg = document.getElementById("dialog-modal-image");
  const selectedComputerItemCount = document.querySelectorAll(
    '#dialog-modal-inventory-list button[data-preview-computer-item="true"].active'
  ).length;
  return {
    imageVisible:
      modalImg ? getComputedStyle(modalImg).display !== "none" && Boolean(modalImg.getAttribute("src")) : false,
    selectedComputerItemCount,
  };
});

const stateText = await page.evaluate(() => {
  if (typeof window.render_game_to_text === "function") {
    return window.render_game_to_text();
  }
  return "{}";
});
const parsedState = JSON.parse(stateText);

if (!computerInventoryPreviewStatus.imageVisible || computerInventoryPreviewStatus.selectedComputerItemCount < 1) {
  throw new Error(
    `Selecting a computer-use inventory item did not show computer-use preview: ${JSON.stringify(
      computerInventoryPreviewStatus
    )}`
  );
}
if (
  !parsedState.selection ||
  parsedState.selection.hotspotType !== "inventory" ||
  Number(parsedState.selection.inventoryItemsOnHotspot || 0) < 1 ||
  Number(parsedState.selection.computerInterfaceItemsOnHotspot || 0) < 1 ||
  Number(parsedState.selection.computerInterfaceImagesOnHotspot || 0) < 1 ||
  Boolean(parsedState.selection.hotspotHasBackgroundImage)
) {
  throw new Error(`Hotspot type/inventory validation failed: ${stateText}`);
}

await page.screenshot({ path: path.join(outputDir, "editor-smoke.png"), fullPage: true });
fs.writeFileSync(path.join(outputDir, "state.json"), stateText);
fs.writeFileSync(path.join(outputDir, "console-errors.json"), JSON.stringify(consoleErrors, null, 2));

await browser.close();
