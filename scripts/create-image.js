const fs = require('fs')
const path = require('path')

// 1x1 transparent PNG (base64)
const base64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII='

const outPath = path.join(__dirname, '..', 'public', 'image.png')

try {
  fs.writeFileSync(outPath, Buffer.from(base64, 'base64'))
  console.log('Created', outPath)
} catch (err) {
  console.error('Failed to write image:', err)
  process.exit(1)
}
