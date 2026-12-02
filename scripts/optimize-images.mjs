import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
// Originals are optional and remain outside public/ to avoid shipping them.
const source = path.join(root, 'asset-originals')
const output = path.join(root, 'public/assets')
const report = []
async function visit(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const input = path.join(directory, entry.name)
    if (entry.isDirectory()) { await visit(input); continue }
    if (!/\.(png|jpe?g|webp)$/i.test(entry.name)) continue
    const relative = path.relative(source, input)
    const target = path.join(output, relative.replace(/\.[^.]+$/, '.opt.webp'))
    const metadata = await sharp(input).metadata()
    const detailed = /map|illustrations/.test(entry.name)
    const portrait = /cutout/.test(entry.name)
    const width = detailed ? metadata.width : portrait ? 1152 : /mobile/.test(entry.name) ? 640 : 1400
    await fs.mkdir(path.dirname(target), { recursive: true })
    await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: detailed || portrait ? 84 : 78, alphaQuality: 100, effort: 6 }).toFile(target)
    report.push({ file: relative, before: (await fs.stat(input)).size, after: (await fs.stat(target)).size })
  }
}
try { await visit(source) } catch (error) {
  if (error.code === 'ENOENT') { console.log('Optimized assets are already included. Put future source images under asset-originals/{images,intro}/ to encode them with Sharp.'); process.exit(0) }
  throw error
}
console.log(JSON.stringify(report, null, 2))
