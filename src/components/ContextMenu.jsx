import { forwardRef } from 'react'

const ContextMenu = forwardRef(function ContextMenu({ menu, items }, ref) {
  if (!menu) return null
  return (
    <div className="context-menu" ref={ref} style={{ left: menu.x, top: menu.y }}>
      {items.map((item, i) => (
        <div
          key={i}
          className={`menu-item${item.danger ? ' danger' : ''}`}
          onClick={() => { item.onClick() }}
        >
          {item.icon} {item.label}
        </div>
      ))}
    </div>
  )
})

export default ContextMenu
