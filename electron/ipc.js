const { ipcMain, BrowserWindow, screen } = require('electron')
const path = require('path')
const { saveConfig, registerShortcut, getShortcut } = require('./config')
const { app } = require('electron')

let mainWindow = null
let settingsWindow = null

function setMainWindow(win) {
  mainWindow = win
}

function throttle(fn, delay) {
  let last = 0
  return function (...args) {
    const now = Date.now()
    if (now - last >= delay) {
      last = now
      fn.apply(this, args)
    }
  }
}

const toggleWindow = throttle(() => {
  if (!mainWindow) return
  if (mainWindow.isVisible()) {
    mainWindow.webContents.send('toggle-collapse')
  } else {
    const { width: screenW } = screen.getPrimaryDisplay().workAreaSize
    const [winW] = mainWindow.getSize()
    mainWindow.setPosition(screenW - winW - 20, 20)
    mainWindow.show()
    mainWindow.focus()
    mainWindow.webContents.send('toggle-bring-back')
  }
}, 400)

function registerAllIpc() {
  ipcMain.on('resize-window', (_event, { width, height }) => {
    if (mainWindow) mainWindow.setSize(width, height)
  })

  ipcMain.on('expand-window', (_event, { width, height, margin = 20 }) => {
    if (!mainWindow) return
    const { workArea } = screen.getPrimaryDisplay()
    const [curX, curY] = mainWindow.getPosition()
    let newX = curX
    let newY = curY

    if (curX + width > workArea.width - margin) {
      newX = workArea.width - width - margin
    }
    if (newX < margin) {
      newX = margin
    }

    if (curY + height > workArea.height - margin) {
      newY = workArea.height - height - margin
    }
    if (newY < margin) {
      newY = margin
    }

    mainWindow.setSize(width, height)
    mainWindow.setPosition(newX, newY)
  })

  ipcMain.on('toggle-pin', () => {
    if (mainWindow) mainWindow.setAlwaysOnTop(!mainWindow.isAlwaysOnTop())
  })

  ipcMain.handle('get-pin-state', () => {
    return mainWindow ? mainWindow.isAlwaysOnTop() : true
  })

  ipcMain.on('hide-window', () => {
    if (mainWindow) mainWindow.hide()
  })

  ipcMain.on('drag-window', (_event, { dx, dy }) => {
    if (mainWindow) {
      const [x, y] = mainWindow.getPosition()
      mainWindow.setPosition(x + dx, y + dy)
    }
  })

  ipcMain.on('set-window-constraints', (_event, { minWidth, minHeight, maxWidth, maxHeight, width, height }) => {
    if (mainWindow) {
      if (minWidth != null && minHeight != null) mainWindow.setMinimumSize(minWidth, minHeight)
      if (maxWidth != null && maxHeight != null) mainWindow.setMaximumSize(maxWidth, maxHeight)
      if (width != null && height != null) mainWindow.setSize(width, height)
    }
  })

  ipcMain.handle('get-shortcut', () => {
    return getShortcut()
  })

  ipcMain.on('set-shortcut', (_event, shortcut) => {
    registerShortcut(shortcut, toggleWindow)
    saveConfig({ shortcut })
  })

  ipcMain.on('update-theme', (_event, theme) => {
    saveConfig({ theme })
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send('theme-changed', theme)
    }
  })

  ipcMain.on('open-settings', () => {
    if (settingsWindow && !settingsWindow.isDestroyed()) {
      settingsWindow.show()
      settingsWindow.focus()
      return
    }
    const { width: screenW, height: screenH } = screen.getPrimaryDisplay().workAreaSize

    settingsWindow = new BrowserWindow({
      width: 420,
      height: 520,
      x: Math.round((screenW - 420) / 2),
      y: Math.round((screenH - 520) / 2),
      frame: false,
      transparent: true,
      resizable: false,
      title: '设置',
      webPreferences: {
        preload: path.join(__dirname, 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false
      }
    })

    if (!app.isPackaged) {
      settingsWindow.loadURL('http://localhost:5173?settings')
    } else {
      settingsWindow.loadFile(path.join(__dirname, '..', 'dist', 'index.html'), { query: { settings: '1' } })
    }

    settingsWindow.on('closed', () => { settingsWindow = null })
  })
}

module.exports = { registerAllIpc, setMainWindow, toggleWindow }
