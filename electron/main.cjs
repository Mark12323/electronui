const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('node:path')
const { EdgeApiClient } = require('./api.cjs')

const isDev = !app.isPackaged
let sessionToken = null
let edgeApi

const allowedApiMethods = new Set([
  'installationCheck', 'createAdminAccount', 'login', 'logout', 'dashboardSummary', 'queryEvents',
  'processingMetrics', 'listCameraGroups', 'listCameras', 'snapshot', 'liveMonitorFrame', 'reviewIncident',
  'incidentEvidence', 'acknowledgeIncident', 'escalateIncident', 'evidenceContent', 'downloadEvidenceContent',
  'verifyEvidence', 'queryAudit', 'listUsers', 'listRoles', 'createUser', 'setUserEnabled', 'assignUserRole',
  'resetUserPassword',
])

function createWindow() {
  const window = new BrowserWindow({
    width: 1480,
    height: 960,
    minWidth: 1120,
    minHeight: 720,
    backgroundColor: '#f5f8fc',
    title: 'AISurv Command',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  })

  if (isDev) window.loadURL('http://localhost:5173')
  else window.loadFile(path.join(__dirname, '../dist/index.html'))
}

app.whenReady().then(() => {
  edgeApi = new EdgeApiClient()

  ipcMain.handle('aisurv:runtime-info', () => ({
    connected: false,
    baseUri: edgeApi.baseUri,
    capabilities: [],
  }))
  ipcMain.handle('aisurv:api', async (_event, method, args = []) => {
    if (!allowedApiMethods.has(method)) throw new Error(`Unsupported AISurv API method: ${method}`)
    return edgeApi[method](...args)
  })
  ipcMain.handle('aisurv:session-state', () => ({ authenticated: Boolean(sessionToken) }))
  ipcMain.handle('aisurv:set-session-token', (_event, token) => {
    sessionToken = typeof token === 'string' && token.length > 0 ? token : null
    return { authenticated: Boolean(sessionToken) }
  })
  ipcMain.handle('aisurv:clear-session', () => {
    sessionToken = null
    return { authenticated: false }
  })

  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
