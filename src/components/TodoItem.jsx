import { EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { formatTime } from '../constants'

export default function TodoItem({
  todo,
  onToggleTimer,
  onToggleTodo,
  onRemove,
  onStartEdit,
  openId,
  setOpenId,
  editing,
  editText,
  setEditText,
  onSaveEdit,
  onEditKeyDown,
  editInputRef
}) {
  return (
    <li className={`${todo.done ? 'done' : ''}${todo.timer.last ? ' timer-running' : ''}`}>
      {editing === todo.id ? (
        <input
          ref={editInputRef}
          className="edit-input"
          value={editText}
          onChange={e => setEditText(e.target.value)}
          onBlur={() => onSaveEdit(todo.id)}
          onKeyDown={e => onEditKeyDown(e, todo.id)}
        />
      ) : (
        <>
          <span className="todo-text" onClick={() => onToggleTimer(todo.id)}>
            {todo.text}
          </span>
          <div className="timer-area">
            <span className={`timer-display${todo.timer.last ? ' running' : ''}`}>{formatTime(todo)}</span>
          </div>
          <div className="item-actions">
            {openId === todo.id ? (
              <div className="item-menu">
                <button onClick={() => { onToggleTodo(todo.id); setOpenId(null) }}>
                  {todo.done ? '↩' : '✓'}
                </button>
                <button onClick={() => onStartEdit(todo)}><EditOutlined /></button>
                <button onClick={() => onRemove(todo.id)}><DeleteOutlined /></button>
              </div>
            ) : (
              <button className="more-btn" onClick={() => setOpenId(todo.id)}>
                <div className="dot-icon"><span/><span/><span/></div>
              </button>
            )}
          </div>
        </>
      )}
    </li>
  )
}
