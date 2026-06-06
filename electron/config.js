const { globalShortcut } = require('electron')
const path = require('path')
const fs = require('fs')
const { app } = require('electron')

let currentShortcut = 'CommandOrControl+Shift+Alt+T'

function getConfigPath() {
  return path.join(app.getPath('userData'), 'config.json')
}

function loadConfig() {
  try {
    if (fs.existsSync(getConfigPath())) {
      const data = JSON.parse(fs.readFileSync(getConfigPath(), 'utf-8'))
      if (data.shortcut) currentShortcut = data.shortcut
    }
  } catch {}
}

function saveConfig(config) {
  try {
    let existing = {}
    if (fs.existsSync(getConfigPath())) {
      existing = JSON.parse(fs.readFileSync(getConfigPath(), 'utf-8'))
    }
    fs.writeFileSync(getConfigPath(), JSON.stringify({ ...existing, ...config }, null, 2))
  } catch {}
}

function registerShortcut(shortcut, toggleFn) {
  globalShortcut.unregisterAll()
  if (shortcut) {
    currentShortcut = shortcut
    try {
      globalShortcut.register(shortcut, toggleFn)
    } catch {}
  }
}

function getShortcut() {
  return currentShortcut
}

module.exports = { loadConfig, saveConfig, registerShortcut, getShortcut }
