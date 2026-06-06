# tixing — Electron + React 19 + Vite 8 todo app

## Dev
- `npm run dev` — starts Vite (port 5173) + Electron via `concurrently` + `wait-on` + `nodemon`
  - Nodemon watches `electron/` directory; auto-restarts Electron on change
  - Vite HMR handles React changes separately (no Electron restart needed)
- Vite may fallback to 5174+ if port is busy; Electron's `electron/main.js` hardcodes `localhost:5173` — update both if needed
- No testing, linting, or typechecking configured
- Package manager: npm (lockfile: `package-lock.json`)
- No TypeScript; plain JSX

## Project Structure

```
electron/              Electron main process
  main.js              App lifecycle + window creation
  preload.js           contextBridge (window.electronAPI)
  ipc.js               All ipcMain handlers (resize, pin, drag, theme, settings)
  tray.js              System tray + context menu
  config.js            config.json read/write + globalShortcut registration

src/                   React renderer
  main.jsx             Entry point
  App.jsx              Router: ?settings → SettingsApp / else TodoApp
  App.less             Core layout styles (title bar, input, list, items, timer, footer)
  constants.js         STORAGE_KEY, dimensions, themes, formatTime()
  hooks/
    useTodos.js        Todo CRUD + timer accumulation + localStorage
    useTheme.js        Theme/timerColor state + CSS variable injection + IPC listener
    useWindowSize.js   DOM measurement + expand/collapse window resize
    useDrag.js         Bubble mousedown → drag or click (with stale-closure-safe ref)
  components/
    TodoApp.jsx        Main: combines hooks, manages collapsed/pinned/menu/editing state
    CollapseBubble.jsx 60×60 bubble icon with drag region
    TitleBar.jsx       Title + setting/pin/minimize/close buttons
    TodoInput.jsx      Input field + add button (internal state)
    TodoList.jsx       Todo item list container
    TodoItem.jsx       Single item: text, timer display, action menu, inline edit
    TodoFooter.jsx     "N 项待完成"
    ContextMenu.jsx    Right-click menu (forwardRef, flexible items)
    SettingsApp.jsx    Settings: theme picker, timer color, shortcut recorder, custom colors
  styles/
    variables.less     Less variables (@bg-start, @text-primary, etc.)
    global.less        * reset, html/body/#root globals, scrollbar
    CollapseBubble.less Bubble styles + popIn/slideIn animations
    ContextMenu.less   Context menu styles
    Settings.less      Settings window + swatches + color picker + shortcut btn
    index.less         Entry: imports all style files
```

## Architecture
- `electron/main.js` — slim entry, delegates to config/tray/ipc modules
- `electron/ipc.js` — all IPC handlers, manages settings window lifecycle
- `electron/config.js` — persistent config + global shortcut registration
- `src/App.jsx` — route based on URL `?settings` param
- `src/hooks/useTodos.js` — todo state management with localStorage persistence
- `src/hooks/useWindowSize.js` — calculates height from measured DOM, calls `expandWindow`
- `src/hooks/useDrag.js` — bubble drag/click detection, uses ref for safe closures
- `src/components/SettingsApp.jsx` — opened in separate BrowserWindow via `open-settings` IPC

## Styling
- Less preprocessor (configured in `vite.config.js`)
- All colors extracted as Less variables in `src/styles/variables.less`
- CSS custom properties (`--bg-start`, `--text-primary`, etc.) for runtime theming via `useTheme`
- Component-level Less files imported through `src/styles/index.less`
- Icons: `@ant-design/icons` (e.g. `PlusOutlined`, `CloseOutlined`, `PushpinFilled`)
- Window border-radius: 16px (on `html`, `#root`, `.app`)

## Build
- `npm run build` — `vite build` → `dist/`
- Electron loads `dist/index.html` in production
- `base: './'` in vite.config (required for Electron `file://` protocol)
