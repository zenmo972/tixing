import { useState } from 'react'
import { PlusOutlined } from '@ant-design/icons'

export default function TodoInput({ onAdd }) {
  const [input, setInput] = useState('')

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      if (input.trim()) {
        onAdd(input.trim())
        setInput('')
      }
    }
  }

  function handleClick() {
    if (input.trim()) {
      onAdd(input.trim())
      setInput('')
    }
  }

  return (
    <div className="todo-input">
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="添加新任务..."
      />
      <button onClick={handleClick}><PlusOutlined /></button>
    </div>
  )
}
