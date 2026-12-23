import { readFileSync } from 'node:fs'
import { locales } from './content.mjs'

const manifest = JSON.parse(readFileSync(new URL('./preview-manifest.json', import.meta.url), 'utf8'))
export const localizedAssets = new Set()

for (const { light, dark, sizes } of Object.values(manifest)) {
  for (const code of Object.keys(locales)) {
    if (code === 'en') continue
    const locale = code.toLowerCase()
    const dims = sizes[locale]
    if (dims?.length !== 6) throw new Error('Missing capture for ' + locale + ' ' + light)
    for (const file of [light, dark]) {
      if (!/^(?:landing|guides)\/[a-z0-9/-]+(?:\.dark)?\.webp$/.test(file))
        throw new Error('Invalid capture ' + file)
      localizedAssets.add('/' + locale + '/_paysum/previews/' + file)
    }
  }
}

export function preview(code, image) {
  if (code === 'en') return image
  const locale = code.toLowerCase()
  const asset = manifest[image.src.split('?')[0]]
  if (!asset) throw new Error('Regenerate the Help preview manifest for ' + image.src)
  const [width, height, lightHash, darkWidth, darkHeight, darkHash] = asset.sizes[locale]
  const base = '/' + locale + '/_paysum/previews/'
  return {
    ...image, width, height, darkWidth, darkHeight,
    src: base + asset.light + '?v=' + lightHash,
    dark: base + asset.dark + '?v=' + darkHash,
  }
}
