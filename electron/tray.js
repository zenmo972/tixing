const { Tray, Menu, nativeImage, app } = require('electron')

let tray

function createTray(toggleFn) {
  const icon = nativeImage.createEmpty()
  tray = new Tray(icon)
  tray.setToolTip('待办清单')
  const contextMenu = Menu.buildFromTemplate([
    { label: '显示/隐藏', click: toggleFn },
    { type: 'separator' },
    { label: '退出', click: () => { app.quit() } }
  ])
  tray.setContextMenu(contextMenu)
  tray.on('click', toggleFn)
}

module.exports = { createTray }
