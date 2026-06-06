import { useEffect, useCallback } from 'react'
import { MIN_HEIGHT, MAX_HEIGHT, WIDTH, COLLAPSE_SIZE } from '../constants'

export function useWindowSize(appRef, todos, collapsed) {
  const updateSizeNow = useCallback(() => {
    if (!appRef.current) return
    const titleBar = appRef.current.querySelector('.title-bar')
    const inputArea = appRef.current.querySelector('.todo-input')
    const list = appRef.current.querySelector('.todo-list')
    const footer = appRef.current.querySelector('.footer')
    const titleH = titleBar ? titleBar.offsetHeight : 48
    const inputH = inputArea ? inputArea.offsetHeight : 64
    const footerH = footer ? footer.offsetHeight : 40
    let listH = 0
    if (list) {
      list.querySelectorAll('li').forEach(item => { listH += item.offsetHeight + 6 })
    }
    let height = titleH + inputH + listH + footerH + 32
    if (height < MIN_HEIGHT) height = MIN_HEIGHT
    if (height > MAX_HEIGHT) height = MAX_HEIGHT
    window.electronAPI?.expandWindow(WIDTH, Math.round(height))
  }, [appRef])

  useEffect(() => {
    const timeout = setTimeout(() => {
      window.electronAPI?.resizeWindow(COLLAPSE_SIZE, COLLAPSE_SIZE)
    }, 0)
    return () => clearTimeout(timeout)
  }, [])

  useEffect(() => {
    if (collapsed) {
      window.electronAPI?.setWindowConstraints({
        minWidth: 60, minHeight: 60, maxWidth: 500, maxHeight: 800, width: 60, height: 60
      })
    } else {
      setTimeout(updateSizeNow, 50)
    }
  }, [collapsed, updateSizeNow])

  useEffect(() => {
    if (collapsed) return
    setTimeout(updateSizeNow, 0)
  }, [todos, collapsed, updateSizeNow])

  return { updateSizeNow }
}
