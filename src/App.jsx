import TodoApp from './components/TodoApp'
import SettingsApp from './components/SettingsApp'

export default function App() {
  const isSettings = new URLSearchParams(window.location.search).has('settings')

  if (isSettings) {
    return <SettingsApp />
  }

  return <TodoApp />
}
