import { useRef, useEffect } from 'react'

export function useDrag(onClick) {
  const state = useRef({ dragging: false, startX: 0, startY: 0, onClick })

  useEffect(() => {
    state.current.onClick = onClick
  })

  function handleMouseDown(e) {
    state.current.dragging = false
    state.current.startX = e.screenX
    state.current.startY = e.screenY
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }

  function handleMouseMove(e) {
    const s = state.current
    const dx = e.screenX - s.startX
    const dy = e.screenY - s.startY
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      s.dragging = true
    }
    if (s.dragging) {
      window.electronAPI?.dragWindow(dx, dy)
      s.startX = e.screenX
      s.startY = e.screenY
    }
  }

  function handleMouseUp() {
    document.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseup', handleMouseUp)
    if (!state.current.dragging) {
      state.current.onClick()
    }
  }

  return { handleMouseDown }
}
