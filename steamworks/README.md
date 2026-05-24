# SteamPipe Demo Upload

This folder contains a repo-local helper for uploading the published Windows demo through the Steamworks SDK at `C:\steamworks_sdk_164`.

The current demo build path remembered by the editor is:

```powershell
C:\Users\Teko\Desktop\MARS\Demo Distro
```

That folder currently contains `All Possible Suspects Demo.exe` and the runtime files SteamPipe should upload.

## One-Time Steamworks Setup

In Steamworks, make sure the demo app has a Windows depot and a launch option that points at:

```text
All Possible Suspects Demo.exe
```

You need the demo app ID and the Windows demo depot ID from Steamworks before running the upload.

## Generate VDF Scripts

This writes generated VDF files under `steamworks/generated` without contacting Steam:

```powershell
.\steamworks\upload-demo.ps1 -AppId <DEMO_APP_ID> -DepotId <DEMO_WINDOWS_DEPOT_ID>
```

## Preview Build

This asks SteamPipe to validate the build without uploading content:

```powershell
.\steamworks\upload-demo.ps1 -AppId <DEMO_APP_ID> -DepotId <DEMO_WINDOWS_DEPOT_ID> -SteamUser <STEAM_USER> -Preview -Run
```

## Upload Build

This uploads the demo build but does not automatically set it live on a branch:

```powershell
.\steamworks\upload-demo.ps1 -AppId <DEMO_APP_ID> -DepotId <DEMO_WINDOWS_DEPOT_ID> -SteamUser <STEAM_USER> -Run
```

To upload and set the build live on a beta branch, add `-SetLiveBranch`. SteamPipe cannot automatically set the default branch live; set the default branch manually from the Steamworks Builds page after upload.

```powershell
.\steamworks\upload-demo.ps1 -AppId <DEMO_APP_ID> -DepotId <DEMO_WINDOWS_DEPOT_ID> -SteamUser <STEAM_USER> -SetLiveBranch qa -Run
```

The script does not store your Steam password. SteamCMD will prompt for your password and Steam Guard code when needed.
