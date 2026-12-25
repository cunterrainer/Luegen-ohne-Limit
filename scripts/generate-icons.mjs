import { deflateSync } from 'node:zlib'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const paper = [0xf4, 0xf0, 0xe8, 255]
const charcoal = [0x20, 0x21, 0x24, 255]
const easy = [0xb5, 0xe4, 0xd4, 255]
const easyInk = [0x28, 0x55, 0x48, 255]
const medium = [0xc7, 0xaf, 0xe3, 255]
const hard = [0xf1, 0x8a, 0x91, 255]

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

function crc32(buffer) {
  let crc = ~0
  for (let index = 0; index < buffer.length; index += 1) {
    crc ^= buffer[index]
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0)
  }
  return ~crc >>> 0
}

function chunk(type, data) {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  const name = Buffer.from(type)
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(Buffer.concat([name, data])))
  return Buffer.concat([length, name, data, crc])
}

function png(width, height, pixel) {
  const raw = Buffer.alloc((width * 4 + 1) * height)
  for (let y = 0; y < height; y += 1) {
    const row = y * (width * 4 + 1)
    raw[row] = 0
    for (let x = 0; x < width; x += 1) {
      const [r, g, b, a] = pixel(x, y)
      const offset = row + 1 + x * 4
      raw[offset] = r
      raw[offset + 1] = g
      raw[offset + 2] = b
      raw[offset + 3] = a
    }
  }
  const header = Buffer.alloc(13)
  header.writeUInt32BE(width, 0)
  header.writeUInt32BE(height, 4)
  header[8] = 8
  header[9] = 6
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

function insideRoundRect(x, y, rect) {
  const { x: rx, y: ry, w, h, r } = rect
  if (x < rx || y < ry || x >= rx + w || y >= ry + h) return false
  const cx = Math.min(Math.max(x, rx + r), rx + w - r)
  const cy = Math.min(Math.max(y, ry + r), ry + h - r)
  const dx = x - cx
  const dy = y - cy
  return dx * dx + dy * dy <= r * r
}

function sample(x, y, size, background, scale) {
  const cards = [
    { fill: hard, letter: false },
    { fill: medium, letter: false },
    { fill: easy, letter: true },
  ].map((card, index) => {
    const width = 250 * scale
    const height = 320 * scale
    const left = (size - width) / 2 - (2 - index) * 28 * scale
    const top = (size - height) / 2 - (2 - index) * 18 * scale
    return { ...card, x: left, y: top, w: width, h: height, r: 36 * scale }
  })
  let color = background
  for (const card of cards) {
    if (!insideRoundRect(x, y, card)) continue
    color = card.fill
    if (!card.letter) continue
    const left = card.x + card.w * 0.24
    const top = card.y + card.h * 0.22
    const thickness = card.w * 0.16
    const stem = card.h * 0.5
    const arm = card.w * 0.4
    const vertical = x >= left && x < left + thickness && y >= top && y < top + stem
    const horizontal = x >= left && x < left + arm && y >= top + stem - thickness && y < top + stem
    if (vertical || horizontal) color = easyInk
  }
  return color
}

function draw(size, background, scale) {
  return png(size, size, (x, y) => {
    const points = [
      [x + 0.25, y + 0.25],
      [x + 0.75, y + 0.25],
      [x + 0.25, y + 0.75],
      [x + 0.75, y + 0.75],
    ]
    const samples = points.map(([px, py]) => sample(px, py, size, background, scale))
    return samples.reduce(
      (sum, color) => [sum[0] + color[0] / 4, sum[1] + color[1] / 4, sum[2] + color[2] / 4, 255],
      [0, 0, 0, 255],
    ).map((channel) => Math.round(channel))
  })
}

function write(path, buffer) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, buffer)
}

write(resolve(root, 'public/icons/icon-192.png'), draw(192, paper, 192 / 512))
write(resolve(root, 'public/icons/icon-512.png'), draw(512, paper, 1))
write(resolve(root, 'public/icons/icon-maskable-512.png'), draw(512, charcoal, 0.72))
write(resolve(root, 'public/apple-touch-icon.png'), draw(180, paper, 180 / 512))
console.log('icons written')
