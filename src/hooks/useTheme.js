import { useState, useEffect } from 'react'
import { themes } from '../constants'

export function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem('tixing-theme') || 'blue')
  const [timerColor, setTimerColor] = useState(() => localStorage.getItem('tixing-timer') || '')

  useEffect(() => {
    window.electronAPI?.onThemeChanged(t => { setTheme(t) })
  }, [])

  useEffect(() => {
    const t = themes[theme] || themes.blue
    const root = document.documentElement
    root.style.setProperty('--bg-start', t.bg1)
    root.style.setProperty('--bg-end', t.bg2)
    root.style.setProperty('--text-primary', t.text)
    root.style.setProperty('--btn-bg', t.btn)
    root.style.setProperty('--btn-hover', t.btnHover)
    root.style.setProperty('--timer-running', timerColor || t.timer)
    localStorage.setItem('tixing-theme', theme)
    localStorage.setItem('tixing-timer', timerColor)
  }, [theme, timerColor])

  return { theme, timerColor, setTheme, setTimerColor }
}
