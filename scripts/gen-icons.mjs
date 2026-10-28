import fs from 'node:fs'
import path from 'node:path'

const PUB = path.resolve('C:/claude space/Vijosh/public')

function svg(size, bg = '#0A1931') {
  const r = Math.round(size * 0.22)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100"><rect width="100" height="100" rx="${r}" fill="${bg}"/><g transform="translate(8,18) scale(0.84)"><path d="M6 8 L32 62 L58 8" stroke="#1657FF" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M58 8 H90 V46 C90 58 82 66 70 66" stroke="#20E3B2" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="6" cy="8" r="6.5" fill="#FDB94E" stroke="white" stroke-opacity="0.12" stroke-width="1"/><circle cx="70" cy="66" r="6.5" fill="#FDB94E" stroke="white" stroke-opacity="0.12" stroke-width="1"/></g></svg>`
}

fs.writeFileSync(path.join(PUB, 'favicon.svg'), svg(512))
fs.writeFileSync(path.join(PUB, 'vj-icon.svg'), svg(512))
console.log('wrote favicon.svg + vj-icon.svg', fs.statSync(path.join(PUB, 'favicon.svg')).size)
