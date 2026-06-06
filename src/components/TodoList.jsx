import TodoItem from './TodoItem'

export default function TodoList({
  todos,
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
    <ul className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleTimer={onToggleTimer}
          onToggleTodo={onToggleTodo}
          onRemove={onRemove}
          onStartEdit={onStartEdit}
          openId={openId}
          setOpenId={setOpenId}
          editing={editing}
          editText={editText}
          setEditText={setEditText}
          onSaveEdit={onSaveEdit}
          onEditKeyDown={onEditKeyDown}
          editInputRef={editInputRef}
        />
      ))}
    </ul>
  )
}
