// Run from the Help repository after capturing the localized dashboard guides.
// Only dimensions and content fingerprints are needed in the static build.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { articles, locales, hash } from '../app/content.mjs'

const root = process.argv[2] || '../storefront/edge/i18n/previews'
const aliases = new Map(Object.entries({
  'help/import': 'guides/settings/import-replace',
  'help/sync': 'guides/settings/shopify-sync',
  'tour/analytics': 'landing/dashboard-analytics',
  'tour/automations': 'landing/dashboard-automations',
  'tour/create-store': 'guides/onboarding/store',
  'tour/customers': 'guides/ops/customers',
  'tour/fraud-shield': 'guides/ops/fraud-shield',
  'tour/orders': 'guides/ops/orders',
  'tour/overview': 'landing/dashboard-overview',
  'tour/premium': 'guides/account/premium',
  'tour/reviews': 'guides/ops/reviews',
  'tour/webhooks': 'guides/integrations/discord-webhooks',
}))

function capture(locale, file) {
  const name = resolve(root, locale, file)
  const data = readFileSync(name)
  assert.equal(data.toString('ascii', 8, 12), 'WEBP', name)
  const type = data.toString('ascii', 12, 16)
  assert.ok(type === 'VP8 ' || type === 'VP8X', name)
  const width = type === 'VP8X' ? data.readUIntLE(24, 3) + 1 : data.readUInt16LE(26) & 0x3fff
  const height = type === 'VP8X' ? data.readUIntLE(27, 3) + 1 : data.readUInt16LE(28) & 0x3fff
  assert.ok(width > 100 && height > 80, name)
  return [width, height, hash(data)]
}

const paths = new Set()
for (const article of articles.values()) {
  for (const block of article.blocks) {
    const media = block.kind === 'image' ? block : block.image
    if (media) paths.add(media.src.split('?')[0])
  }
}
const manifest = {}
for (const path of [...paths].sort()) {
  const name = path.match(/^\/images\/dashboard\/([a-z0-9/-]+)\.webp$/)?.[1]
  assert.ok(name, path)
  const stem = aliases.get(name) || 'guides/' + name
  const light = stem + '.webp'
  const dark = stem + (stem.startsWith('landing/') ? '-dark' : '.dark') + '.webp'
  const sizes = {}
  for (const code of Object.keys(locales)) {
    if (code === 'en') continue
    const locale = code.toLowerCase()
    const [width, height, lightHash] = capture(locale, light)
    const [darkWidth, darkHeight, darkHash] = capture(locale, dark)
    sizes[locale] = [width, height, lightHash, darkWidth, darkHeight, darkHash]
  }
  manifest[path] = { light, dark, sizes }
}
const entries = Object.entries(manifest).map(([key, item]) =>
  '  ' + JSON.stringify(key) + ': ' + JSON.stringify(item))
writeFileSync('app/preview-manifest.json', '{\n' + entries.join(',\n') + '\n}\n')
console.log('Verified ' + entries.length + ' preview pairs in ' + (Object.keys(locales).length - 1) + ' languages.')
