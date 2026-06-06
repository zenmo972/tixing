import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { imagesToIco } from 'png-to-ico'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SIZE = 256
const BG_COLOR = { r: 93, g: 143, b: 201 }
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
  const scale = size / SIZE

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4
      const sx = Math.round(x / scale)
      const sy = Math.round(y / scale)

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
      const a = 255

      const margin = size * 0.22
      const lineW = Math.max(1, size * 0.08)
      const lineGap = size * 0.1
      const lineLen = size * 0.5
      const cx = size / 2
      const cy = size / 2
      const startX = Math.round(cx - lineLen / 2)
      const endX = Math.round(cx + lineLen / 2)

      const lines = [cy - lineGap, cy, cy + lineGap]

      for (const ly of lines) {
        const y1 = Math.round(ly - lineW / 2)
        const y2 = Math.round(ly + lineW / 2)
        if (y >= y1 && y <= y2 && x >= startX && x <= endX) {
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
const images = sizes.map(s => createIconBuffer(s))
const ico = imagesToIco(images)

const outDir = path.join(__dirname, '..', 'build')
fs.mkdirSync(outDir, { recursive: true })
fs.writeFileSync(path.join(outDir, 'icon.ico'), ico)
console.log('build/icon.ico generated')
