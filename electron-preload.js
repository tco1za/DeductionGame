"use strict";

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("deductionEditorHost", {
  publishGame(payload) {
    return ipcRenderer.invoke("deduction-editor:publish-game", payload || {});
  },
});
