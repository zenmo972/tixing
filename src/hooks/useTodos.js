import { useState, useEffect } from 'react'
import { STORAGE_KEY } from '../constants'

export function useTodos() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return []
    const data = JSON.parse(saved)
    return data.map(t => {
      if (t.timer && 'running' in t.timer) return { ...t, timer: { elapsed: 0, last: null } }
      return t
    })
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    const interval = setInterval(() => {
      setTodos(prev => prev.map(t => {
        if (!t.timer.last || t.done) return t
        const elapsed = Date.now() - t.timer.last
        if (elapsed > 600000) {
          return { ...t, timer: { elapsed: t.timer.elapsed, last: null } }
        }
        return { ...t, timer: { elapsed: t.timer.elapsed + elapsed, last: Date.now() } }
      }))
    }, 30000)
    return () => clearInterval(interval)
  }, [])

  function addTodo(text) {
    setTodos(prev => [...prev, {
      id: Date.now(),
      text: text.trim(),
      done: false,
      timer: { elapsed: 0, last: null }
    }])
  }

  function toggleTodo(id) {
    setTodos(prev => prev.map(t => {
      if (t.id !== id) return t
      const nextDone = !t.done
      if (nextDone && t.timer.last) {
        return {
          ...t,
          done: true,
          timer: { elapsed: t.timer.elapsed + Date.now() - t.timer.last, last: null }
        }
      }
      return { ...t, done: nextDone }
    }))
  }

  function removeTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  function editTodo(id, text) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text } : t))
  }

  function toggleTimer(id) {
    setTodos(prev => prev.map(t => {
      if (t.id !== id || t.done) return t
      if (t.timer.last) {
        return { ...t, timer: { elapsed: t.timer.elapsed + Date.now() - t.timer.last, last: null } }
      }
      return { ...t, timer: { ...t.timer, last: Date.now() } }
    }))
  }

  function clearCompleted() {
    setTodos(prev => prev.filter(t => !t.done))
  }

  return { todos, addTodo, toggleTodo, removeTodo, editTodo, toggleTimer, clearCompleted }
}
