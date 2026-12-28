const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("screenNames", {
  onJob: (cb) => ipcRenderer.on("names:job", (_e, job) => cb(job)),
  found: (list) => ipcRenderer.send("names:found", list),
  note: (text) => ipcRenderer.send("names:note", text)
});
