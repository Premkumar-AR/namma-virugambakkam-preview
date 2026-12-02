import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const canvas = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#fffcf7"/><circle cx="972" cy="345" r="345" fill="#f6d229"/><rect x="64" y="64" width="66" height="6" rx="3" fill="#f6d229"/><g font-family="Arial,sans-serif"><text x="64" y="116" font-size="20" font-weight="700" letter-spacing="3" fill="#a40720">NAMMA VIRUGAMBAKKAM</text><text x="60" y="245" font-size="76" font-weight="800" fill="#111210">Our place.</text><text x="60" y="336" font-size="76" font-weight="800" fill="#a40720">Our people.</text><text x="64" y="432" font-size="24" font-weight="700" fill="#a40720">R. SABARINATHAN</text><text x="64" y="470" font-size="20" fill="#625c55">Virugambakkam, Tamil Nadu</text><text x="64" y="563" font-size="18" fill="#625c55">Your constituency. Your voice.</text></g><rect y="622" width="1200" height="8" fill="#a40720"/></svg>`)
const portrait = await sharp(path.join(root, 'public/assets/images/sabarinathan-vijay-cutout.opt.webp')).resize({ width: 760 }).toBuffer()
await sharp(canvas).composite([{ input: portrait, left: 478, top: 70 }]).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(root, 'public/og-image.jpg'))
await sharp(path.join(root, 'public/assets/images/favicon.svg')).resize(180, 180).png().toFile(path.join(root, 'public/apple-icon.png'))
console.log('Generated 1200×630 Open Graph image and 180×180 Apple icon.')
