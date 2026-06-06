const fs = require('fs')
const path = require('path')
const { imagesToIco } = require('png-to-ico')

const SIZE = 256
const BG_COLOR = { r: 93, g: 143, b: 201 } // match @btn-hover (#5b8fc9)
const LINE_COLOR = { r: 255, g: 255, b: 255 }
const CORNER_RADIUS = 48

function isInside(x, y) {
  const cx = x - SIZE / 2
  const cy = y - SIZE / 2
  const half = SIZE / 2
  if (Math.abs(cx) <= half - CORNER_RADIUS && Math.abs(cy) <= half - CORNER_RADIUS) return true
  if (Math.abs(cx) > half || Math.abs(cy) > half) return false
  const dx = Math.abs(cx) - (half - CORNER_RADIUS)
  const dy = Math.abs(cy) - (half - CORNER_RADIUS)
  return dx * dx + dy * dy <= CORNER_RADIUS * CORNER_RADIUS
}

function createIconBuffer(size) {
  const data = Buffer.alloc(size * size * 4)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4
      const s = size / SIZE
      const sx = Math.round(x / s)
      const sy = Math.round(y / s)

      if (!isInside(sx, sy)) {
        data[i] = 0
        data[i + 1] = 0
        data[i + 2] = 0
        data[i + 3] = 0
        continue
      }

      let r = BG_COLOR.r
      let g = BG_COLOR.g
      let b = BG_COLOR.b
      let a = 255

      const margin = size * 0.22
      const lineW = size * 0.08
      const lineGap = size * 0.1
      const lineLen = size * 0.5
      const cx = size / 2
      const cy = size / 2
      const startX = cx - lineLen / 2

      const lines = [
        cy - lineGap,
        cy,
        cy + lineGap
      ]

      for (const ly of lines) {
        if (Math.abs(y - ly) <= lineW / 2 && x >= startX && x <= startX + lineLen) {
          r = LINE_COLOR.r
          g = LINE_COLOR.g
          b = LINE_COLOR.b
          break
        }
      }

      data[i] = r
      data[i + 1] = g
      data[i + 2] = b
      data[i + 3] = a
    }
  }
  return { width: size, height: size, data }
}

const sizes = [256, 48, 32, 16]
const images = sizes.map(size => ({
  width: size,
  height: size,
  data: createIconBuffer(size).data
}))

const ico = imagesToIco(images)
fs.mkdirSync(path.join(__dirname, '..', 'build'), { recursive: true })
fs.writeFileSync(path.join(__dirname, '..', 'build', 'icon.ico'), ico)
console.log('icon.ico generated')
