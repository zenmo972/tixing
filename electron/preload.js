const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,
  resizeWindow: (width, height) => ipcRenderer.send('resize-window', { width, height }),
  expandWindow: (width, height) => ipcRenderer.send('expand-window', { width, height }),
  togglePin: () => ipcRenderer.send('toggle-pin'),
  getPinState: () => ipcRenderer.invoke('get-pin-state'),
  hideWindow: () => ipcRenderer.send('hide-window'),
  dragWindow: (dx, dy) => ipcRenderer.send('drag-window', { dx, dy }),
  setWindowConstraints: (opts) => ipcRenderer.send('set-window-constraints', opts),
  getShortcut: () => ipcRenderer.invoke('get-shortcut'),
  setShortcut: (shortcut) => ipcRenderer.send('set-shortcut', shortcut),
  onToggleCollapse: (cb) => ipcRenderer.on('toggle-collapse', cb),
  onToggleBringBack: (cb) => ipcRenderer.on('toggle-bring-back', cb),
  openSettings: () => ipcRenderer.send('open-settings'),
  isSettingsWindow: () => new URLSearchParams(window.location.search).has('settings'),
  updateTheme: (theme) => ipcRenderer.send('update-theme', theme),
  onThemeChanged: (cb) => ipcRenderer.on('theme-changed', (_e, theme) => cb(theme))
})
