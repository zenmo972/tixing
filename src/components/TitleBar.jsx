import { SettingOutlined, PushpinFilled, PushpinOutlined, MinusOutlined, CloseOutlined } from '@ant-design/icons'

export default function TitleBar({ pinned, onTogglePin, onCollapse, onClose, onSettings }) {
  return (
    <div className="title-bar">
      <span className="title-text">待办清单</span>
      <div className="title-actions">
        <button className="title-btn" onClick={onSettings} title="设置">
          <SettingOutlined />
        </button>
        <button className="title-btn" onClick={onTogglePin}>
          {pinned ? <PushpinFilled /> : <PushpinOutlined />}
        </button>
        <button className="title-btn" onClick={onCollapse} title="悬浮图标">
          <MinusOutlined />
        </button>
        <button className="title-btn close-btn" onClick={onClose}><CloseOutlined /></button>
      </div>
    </div>
  )
}
