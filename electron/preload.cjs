const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('aisurv', {
  getRuntimeInfo: () => ipcRenderer.invoke('aisurv:runtime-info'),
  call: (method, ...args) => ipcRenderer.invoke('aisurv:api', method, args),
  getSessionState: () => ipcRenderer.invoke('aisurv:session-state'),
  setSessionToken: (token) => ipcRenderer.invoke('aisurv:set-session-token', token),
  clearSession: () => ipcRenderer.invoke('aisurv:clear-session'),
  onOperationalUpdate: (callback) => {
    const listener = (_event, payload) => callback(payload)
    ipcRenderer.on('aisurv:operational-update', listener)
    return () => ipcRenderer.removeListener('aisurv:operational-update', listener)
  },
})
