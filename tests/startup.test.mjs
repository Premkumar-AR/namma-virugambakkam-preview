import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const source = fs.readFileSync(path.join(root, 'lib/intro-startup.ts'), 'utf8')
const script = source.match(/export const introBootScript = `([\s\S]*?)`/)[1].replace(/\$\{JSON\.stringify\(process\.env\.NEXT_PUBLIC_BASE_PATH \|\| ""\)\}/, '""').replaceAll('\\\\', '\\')
function boot(pathname = '/', hash = '') {
  const classes = new Set()
  let expiry, ready
  const stage = { hidden: false }, content = { inert: true }
  const html = { dataset: {}, classList: { add: (...names) => names.forEach(n => classes.add(n)), remove: (...names) => names.forEach(n => classes.delete(n)) } }
  vm.runInNewContext(script, {
    location: { pathname, hash },
    document: { documentElement: html, getElementById: id => id === 'intro-stage' ? stage : content },
    window: { addEventListener: (_name, listener) => { ready = listener } },
    setTimeout: callback => { expiry = callback; return 1 },
    clearTimeout: () => { expiry = undefined },
  })
  return { classes, html, stage, content, expire: () => expiry?.(), ready: () => ready?.() }
}
test('first visit covers content before React can hydrate', () => {
  const state = boot()
  assert.ok(state.classes.has('intro-pending'))
  assert.ok(state.classes.has('intro-running'))
  assert.equal(state.html.dataset.introBoot, 'pending')
  assert.match(source, /#site-content\{visibility:hidden!important\}/)
})
test('deep links and unknown routes retain immediate page access', () => {
  assert.equal(boot('/', '#voice').classes.size, 0)
  assert.equal(boot('/missing').classes.size, 0)
  assert.ok(boot('/en/').classes.has('intro-pending'))
})
test('failed bootstrap releases the page instead of leaving a permanent loader', () => {
  const state = boot()
  state.expire()
  assert.equal(state.classes.size, 0)
  assert.equal(state.stage.hidden, true)
  assert.equal(state.content.inert, false)
})
test('started intro cancels the startup timeout', () => {
  const state = boot()
  state.ready()
  state.expire()
  assert.equal(state.html.dataset.introBoot, 'pending')
})
test('all shipped raster images use optimized variants', () => {
  const directory = path.join(root, 'public/assets/images')
  const files = fs.readdirSync(directory, { recursive: true }).filter(f => /\.(png|jpe?g|webp)$/i.test(f))
  assert.ok(files.length > 10)
  assert.ok(files.every(file => file.endsWith('.opt.webp')))
  assert.ok(fs.statSync(path.join(directory, 'sabarinathan-vijay-cutout.mobile.opt.webp')).size < 65000)
})
