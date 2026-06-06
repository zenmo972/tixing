import { useState, useEffect, useRef } from 'react'
import {
  PushpinFilled, PushpinOutlined, CloseOutlined,
  UnorderedListOutlined, SettingOutlined, DeleteOutlined
} from '@ant-design/icons'
import { useTodos } from '../hooks/useTodos'
import { useTheme } from '../hooks/useTheme'
import { useWindowSize } from '../hooks/useWindowSize'
import { useDrag } from '../hooks/useDrag'
import CollapseBubble from './CollapseBubble'
import TitleBar from './TitleBar'
import TodoInput from './TodoInput'
import TodoList from './TodoList'
import TodoFooter from './TodoFooter'
import ContextMenu from './ContextMenu'

export default function TodoApp() {
  const { todos, addTodo, toggleTodo, removeTodo, editTodo, toggleTimer, clearCompleted } = useTodos()
  useTheme()

  const [collapsed, setCollapsed] = useState(true)
  const [pinned, setPinned] = useState(true)
  const [openId, setOpenId] = useState(null)
  const [editing, setEditing] = useState(null)
  const [editText, setEditText] = useState('')
  const [menu, setMenu] = useState(null)
  const [now, setNow] = useState(Date.now())

  const appRef = useRef(null)
  const editInputRef = useRef(null)
  const menuRef = useRef(null)
  const toggleThrottle = useRef(0)

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 100)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenu(null)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  useEffect(() => {
    function handleToggle() {
      const now = Date.now()
      if (now - toggleThrottle.current < 500) return
      toggleThrottle.current = now
      setCollapsed(c => !c)
    }
    function handleBringBack() {
      setCollapsed(true)
    }
    window.electronAPI?.onToggleCollapse(handleToggle)
    window.electronAPI?.onToggleBringBack(handleBringBack)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('collapsed', collapsed)
  }, [collapsed])

  useWindowSize(appRef, todos, collapsed)

  useEffect(() => {
    if (editing && editInputRef.current) {
      editInputRef.current.focus()
      editInputRef.current.select()
    }
  }, [editing])

  function toggleCollapse() {
    const goingToBubble = !collapsed
    if (goingToBubble && !pinned) {
      window.electronAPI?.togglePin()
      setPinned(true)
    }
    setCollapsed(c => !c)
    if (!goingToBubble) {
      window.electronAPI?.setWindowConstraints({ minWidth: 400, minHeight: 300, maxWidth: 500, maxHeight: 800 })
    }
  }

  function handleContextMenu(e) {
    e.preventDefault()
    const menuW = 160, menuH = 180
    let x = e.clientX, y = e.clientY
    if (x + menuW > window.innerWidth) x = window.innerWidth - menuW - 8
    if (y + menuH > window.innerHeight) y = window.innerHeight - menuH - 8
    if (x < 4) x = 4
    if (y < 4) y = 4
    setMenu({ x, y })
  }

  const { handleMouseDown } = useDrag(toggleCollapse)

  function startEdit(todo) {
    setEditing(todo.id)
    setEditText(todo.text)
    setOpenId(null)
  }

  function saveEdit(id) {
    if (editText.trim()) {
      editTodo(id, editText.trim())
    }
    setEditing(null)
    setEditText('')
  }

  function handleEditKeyDown(e, id) {
    if (e.key === 'Enter') saveEdit(id)
    if (e.key === 'Escape') { setEditing(null); setEditText('') }
  }

  if (collapsed) {
    const collapsedItems = [
      {
        icon: <UnorderedListOutlined />,
        label: '展开清单',
        onClick: () => { toggleCollapse(); setMenu(null) }
      },
      {
        icon: pinned ? <PushpinFilled /> : <PushpinOutlined />,
        label: pinned ? '取消置顶' : '置顶',
        onClick: () => { window.electronAPI?.togglePin(); setPinned(!pinned); setMenu(null) }
      },
      {
        icon: <CloseOutlined />,
        label: '隐藏到托盘',
        onClick: () => { window.electronAPI?.hideWindow(); setMenu(null) }
      }
    ]
    return (
      <CollapseBubble onMouseDown={handleMouseDown} onContextMenu={handleContextMenu}>
        <ContextMenu ref={menuRef} menu={menu} items={collapsedItems} />
      </CollapseBubble>
    )
  }

  const expandedItems = [
    {
      icon: <SettingOutlined />,
      label: '设置',
      onClick: () => { setMenu(null); window.electronAPI?.openSettings() }
    },
    {
      icon: pinned ? <PushpinFilled /> : <PushpinOutlined />,
      label: pinned ? '取消置顶' : '置顶',
      onClick: () => { window.electronAPI?.togglePin(); setPinned(!pinned); setMenu(null) }
    },
    {
      icon: <CloseOutlined />,
      label: '隐藏到托盘',
      onClick: () => { window.electronAPI?.hideWindow(); setMenu(null) }
    },
    {
      icon: <DeleteOutlined />,
      label: '清空已完成',
      danger: true,
      onClick: () => { setMenu(null); if (window.confirm('清空所有已完成任务？')) clearCompleted() }
    }
  ]

  return (
    <div className="app" ref={appRef} onContextMenu={handleContextMenu}>
      <TitleBar
        pinned={pinned}
        onTogglePin={() => { window.electronAPI?.togglePin(); setPinned(!pinned) }}
        onCollapse={toggleCollapse}
        onClose={() => window.electronAPI?.hideWindow()}
        onSettings={() => window.electronAPI?.openSettings()}
      />
      <TodoInput onAdd={addTodo} />
      <TodoList
        todos={todos}
        onToggleTimer={toggleTimer}
        onToggleTodo={toggleTodo}
        onRemove={removeTodo}
        onStartEdit={startEdit}
        openId={openId}
        setOpenId={setOpenId}
        editing={editing}
        editText={editText}
        setEditText={setEditText}
        onSaveEdit={saveEdit}
        onEditKeyDown={handleEditKeyDown}
        editInputRef={editInputRef}
      />
      <TodoFooter activeCount={todos.filter(t => !t.done).length} />
      <ContextMenu ref={menuRef} menu={menu} items={expandedItems} />
    </div>
  )
}
