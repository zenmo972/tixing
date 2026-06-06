import { useState, useEffect } from 'react'
import { CloseOutlined } from '@ant-design/icons'
import { themes } from '../constants'
import { useTheme } from '../hooks/useTheme'

export default function SettingsApp() {
  const { theme, timerColor, setTheme, setTimerColor } = useTheme()
  const [shortcut, setShortcut] = useState('')
  const [recording, setRecording] = useState(false)

  useEffect(() => {
    window.electronAPI?.getShortcut().then(setShortcut)
  }, [])

  function startRecord() {
    setRecording(true)
  }

  function handleRecordKey(e) {
    e.preventDefault()
    const parts = []
    if (e.ctrlKey || e.metaKey) parts.push('CommandOrControl')
    if (e.altKey) parts.push('Alt')
    if (e.shiftKey) parts.push('Shift')
    const key = e.key
    if (!['Control', 'Alt', 'Shift', 'Meta'].includes(key)) {
      parts.push(key.length === 1 ? key.toUpperCase() : key)
      const combo = parts.join('+')
      setShortcut(combo)
      setRecording(false)
      window.electronAPI?.setShortcut(combo)
    }
  }

  useEffect(() => {
    if (recording) {
      document.addEventListener('keydown', handleRecordKey)
      return () => document.removeEventListener('keydown', handleRecordKey)
    }
  }, [recording])

  return (
    <div className="app settings-window">
      <div className="settings-header">
        <span className="title-text">设置</span>
        <button className="title-btn" onClick={() => window.close()}><CloseOutlined /></button>
      </div>
      <div className="settings-body">
        <div className="setting-group">
          <label>主题颜色</label>
          <div className="color-options">
            {Object.keys(themes).map(key => (
              <div
                key={key}
                className={`color-swatch ${theme === key ? 'active' : ''}`}
                style={{
                  background: `linear-gradient(135deg, ${themes[key].bg1}, ${themes[key].bg2})`,
                  borderColor: themes[key].btn
                }}
                onClick={() => { setTheme(key); setTimerColor(''); localStorage.removeItem('tixing-timer') }}
              />
            ))}
          </div>
        </div>
        <div className="setting-group">
          <label>进行中颜色</label>
          <div className="color-options">
            {Object.keys(themes).map(key => (
              <div
                key={key}
                className={`color-swatch ${(timerColor || themes[theme]?.timer) === themes[key].timer ? 'active' : ''}`}
                style={{ background: themes[key].timer, borderColor: themes[key].btn }}
                onClick={() => { setTimerColor(themes[key].timer); document.documentElement.style.setProperty('--timer-running', themes[key].timer) }}
              />
            ))}
          </div>
        </div>
        <div className="setting-group">
          <label>全局快捷键</label>
          <div className="shortcut-row">
            <button className="shortcut-btn" onClick={startRecord}>
              {recording ? '按下按键...' : shortcut || '点击设置'}
            </button>
          </div>
        </div>
        <div className="setting-group">
          <label>自定义颜色</label>
          <div className="custom-color-row">
            <input type="color" className="color-picker" value={themes[theme]?.bg1 || '#e8f4fd'}
              onChange={e => { document.documentElement.style.setProperty('--bg-start', e.target.value); document.documentElement.style.setProperty('--bg-end', e.target.value + 'cc') }} />
            <input type="color" className="color-picker" value={themes[theme]?.text || '#4a6fa5'}
              onChange={e => { document.documentElement.style.setProperty('--text-primary', e.target.value) }} />
            <input type="color" className="color-picker" value={themes[theme]?.timer || '#52c41a'}
              onChange={e => { setTimerColor(e.target.value); document.documentElement.style.setProperty('--timer-running', e.target.value) }} />
          </div>
        </div>
      </div>
    </div>
  )
}
