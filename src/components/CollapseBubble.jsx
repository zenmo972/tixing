import { UnorderedListOutlined } from '@ant-design/icons'

export default function CollapseBubble({ onMouseDown, onContextMenu, children }) {
  return (
    <div className="app collapsed" onMouseDown={onMouseDown} onContextMenu={onContextMenu}>
      <div className="collapse-bubble">
        <UnorderedListOutlined className="collapse-icon" />
      </div>
      {children}
    </div>
  )
}
