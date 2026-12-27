// Run from the Help root with Node 24, playwright-core and Chrome after a change
// to the brand, Help heading or locale list. Publishing needs only the static PNGs.
import assert from 'node:assert/strict'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'

const root = process.env.PLAYWRIGHT_CORE_PATH ?? process.cwd()
const require = createRequire(resolve(root, 'package.json'))
const { chromium } = require('playwright-core')
const file = (name, type) => readFile(name, 'base64').then(data => 'data:' + type + ';base64,' + data)
const font = await file('fonts/geist-latin.woff2', 'font/woff2')
const logo = await file('logo/light.svg', 'image/svg+xml')
const icons = await Promise.all(['buyer-help', 'store-setup', 'accounts', 'payments']
  .map(name => file('images/categories/' + name + '.png', 'image/png')))
const locales = JSON.parse(await readFile('locales/languages.json', 'utf8'))
const out = 'images/sharing/v1'
await mkdir(out, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', args: ['--disable-background-networking'] })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  await page.route('**/*', route => route.abort())
  await page.setContent(`<!doctype html><meta charset="utf-8"><style>
    @font-face { font-family: Geist; src: url(${font}); font-weight: 100 900 }
    * { box-sizing: border-box }
    body { margin: 0; height: 630px; display: flex; padding: 90px; gap: 48px; align-items: center;
      background: #fff; color: #141518; font-family: Geist, -apple-system, system-ui, sans-serif }
    main { flex: 1; min-width: 0 }
    main img { width: 310px; display: block }
    h1 { font-weight: 590; line-height: 1.14; letter-spacing: -.042em; margin: 36px 0 0;
      text-wrap: balance; overflow-wrap: normal }
    :is(:lang(hi), :lang(th), :lang(ar)) h1 { letter-spacing: normal; line-height: 1.4 }
    aside { display: grid; grid-template-columns: repeat(2, 148px); gap: 18px }
    aside img { width: 148px; height: 148px }
  </style><main><img alt="Paysum" src="${logo}"><h1></h1></main>
  <aside>${icons.map(src => '<img alt="" src="' + src + '">').join('')}</aside>`)
  await page.evaluate(async () => {
    await Promise.all([...document.images].map(image => image.decode()))
    await document.fonts.ready
  })
  for (const code of Object.keys(locales)) {
    const labels = code === 'en' ? {} : JSON.parse(await readFile('locales/' + code + '.json', 'utf8'))
    const text = code === 'en' ? 'Help Center' : labels['Help Center']
    assert(text?.trim())
    const size = await page.evaluate(async ({ code, text }) => {
      const title = document.querySelector('h1')
      document.documentElement.lang = code
      document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr'
      title.textContent = text
      title.style.fontSize = '92px'
      await document.fonts.ready
      const fits = () => title.scrollWidth <= title.clientWidth && title.scrollHeight <= 245
      for (let size = 92; size >= 54; size -= 2) {
        title.style.fontSize = size + 'px'
        if (fits()) return size
      }
      return 0
    }, { code, text })
    assert(size, 'No room for ' + code)
    const image = await page.screenshot({ type: 'png' })
    await writeFile(out + '/' + code.toLowerCase() + '.png', image)
    console.log(code, size, image.length)
  }
} finally {
  await browser.close()
}
