export const STORAGE_KEY = 'tixing-todos'

export const MIN_HEIGHT = 200
export const MAX_HEIGHT = 800
export const WIDTH = 480
export const COLLAPSE_SIZE = 60

export function formatTime(todo) {
  const ms = todo.timer.elapsed + (todo.timer.last ? Date.now() - todo.timer.last : 0)
  const totalSec = Math.floor(ms / 1000)
  const h = Math.floor(totalSec / 3600)
  const m = Math.floor((totalSec % 3600) / 60)
  const s = totalSec % 60
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export const themes = {
  blue: { bg1: '#e8f4fd', bg2: '#d0eafc', text: '#4a6fa5', btn: '#7db4d9', btnHover: '#5b8fc9', timer: '#42a5f5' },
  purple: { bg1: '#f0e8fd', bg2: '#e0d0fc', text: '#6a4fa5', btn: '#a07dd9', btnHover: '#7d5bc9', timer: '#ab47bc' },
  green: { bg1: '#e8fdf0', bg2: '#d0fce0', text: '#4fa56a', btn: '#7dd99e', btnHover: '#5bc986', timer: '#66bb6a' },
  pink: { bg1: '#fde8f0', bg2: '#fcd0e0', text: '#a54f6a', btn: '#d97d9e', btnHover: '#c95b7d', timer: '#ec407a' },
  orange: { bg1: '#fdf0e8', bg2: '#fce0d0', text: '#a56a4f', btn: '#d99e7d', btnHover: '#c9865b', timer: '#ffa726' }
}
