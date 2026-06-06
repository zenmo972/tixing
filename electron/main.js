const { app, BrowserWindow, globalShortcut } = require('electron')
const path = require('path')
const { loadConfig, registerShortcut } = require('./config')
const { createTray } = require('./tray')
const { registerAllIpc, setMainWindow, toggleWindow } = require('./ipc')

let mainWindow

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 60,
    height: 60,
    minWidth: 60,
    maxWidth: 500,
    minHeight: 60,
    maxHeight: 800,
    x: require('electron').screen.getPrimaryDisplay().workAreaSize.width - 500,
    y: 20,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  if (process.env.NODE_ENV === 'development' || !app.isPackaged) {
    mainWindow.loadURL('http://localhost:5173')
  } else {
    mainWindow.loadFile(path.join(__dirname, '..', 'dist', 'index.html'))
  }

  mainWindow.on('close', e => {
    if (!app.isQuitting) {
      e.preventDefault()
      mainWindow.hide()
    }
  })

  setMainWindow(mainWindow)
  registerAllIpc()
}

app.whenReady().then(() => {
  loadConfig()
  createWindow()
  createTray(toggleWindow)
  registerShortcut(require('./config').getShortcut(), toggleWindow)
})

app.on('window-all-closed', () => {})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})

app.on('will-quit', () => {
  globalShortcut.unregisterAll()
})
