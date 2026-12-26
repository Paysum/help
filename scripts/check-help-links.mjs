import { localizedAssets } from '../app/previews.mjs'
import { parse } from 'parse5'
import { readFileSync, statSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import { articles, locales } from '../app/content.mjs'
import { address, prefix } from '../app/render.mjs'

const read = file => readFileSync(resolve('out', file), 'utf8')
const langs = Object.keys(locales)
const paths = ['/', '/help', ...Array.from(articles.keys(), slug => '/help/' + slug)]
const pages = new Map()
const assets = new Set()
const anchors = new Map()
const out = resolve('out')
let total = 0

function checkAsset(path) {
  if (assets.has(path)) return
  const file = resolve(out, decodeURIComponent(path.slice(1)))
  if (!file.startsWith(out + sep) || !statSync(file, { throwIfNoEntry: false })?.isFile())
    throw new Error('Missing local asset ' + path)
  assets.add(path)
}

for (const [file, languages] of [['sitemap.xml', ['en']], ['sitemap-languages.xml', langs.slice(1)]]) {
  const expected = new Set(languages.flatMap(code => paths.map(path => prefix(code) + path)))
  for (const [, href] of read(file).matchAll(/<loc>(.*?)<\/loc>/g)) {
    const { pathname } = new URL(href)
    if (href !== address + pathname || !expected.delete(pathname)) throw new Error('Invalid sitemap URL ' + href)
    pages.set(pathname, new Set())
  }
  if (expected.size) throw new Error(file + ' missing ' + [...expected][0])
}

const parsedURLs = new Map()
function checkPage(code, route) {
  const base = prefix(code) + '/'
  const pathname = prefix(code) + route
  const html = read(pathname.slice(1) + (route === '/' ? 'index' : '') + '.html')
  const ids = pages.get(pathname)
  const alternates = new Set([...langs, 'x-default'])
  let canonical, language, title, description, headings = 0
  function fail(reason) { throw new Error(pathname + ' — ' + reason) }
  function check(href, switcher) {
    if (!href) return
    let url = parsedURLs.get(href)
    if (!url) {
      url = new URL(href, address + pathname)
      if (href.startsWith('/') || href.startsWith('https://')) parsedURLs.set(href, url)
    }
    if (url.protocol !== 'https:') fail('Unexpected link protocol ' + href)
    if (url.origin !== address) return
    total++
    if (localizedAssets.has(url.pathname)) {
      if (!url.pathname.startsWith(base + '_paysum/previews/')) fail('Wrong language for screenshot ' + href)
      return
    }
    if (!pages.has(url.pathname)) { checkAsset(url.pathname); return }
    if (!switcher && !url.pathname.startsWith(base)) fail('Locale switch in ' + href)
    if (switcher && url.pathname !== prefix(switcher) + route) fail('Language link changed pages ' + href)
    if (url.hash) anchors.set(url.pathname + url.hash, [url, pathname])
  }
  function inspect(node) {
    const tag = node.tagName
    if (tag) {
      // Avoid allocating an array of pairs for every element on every translated page.
      const a = Object.create(null)
      for (const { name, value } of node.attrs) a[name] = value
      if (a.id) {
        if (ids.has(a.id)) fail('Duplicate id ' + a.id)
        ids.add(a.id)
      }
      if (tag === 'html') language = a.lang
      if (tag === 'title' && node.namespaceURI.endsWith('xhtml')) title = node.childNodes[0]?.value
      if (tag === 'meta' && a.name === 'description') description = a.content
      if (tag === 'h1') headings++
      if (tag === 'link' && a.rel === 'canonical') canonical = a.href
      else if (tag === 'link' && a.rel === 'alternate') {
        const lang = a.hreflang
        if (!alternates.delete(lang) || a.href !== address + prefix(lang === 'x-default' ? 'en' : lang) + route)
          fail('Invalid hreflang link ' + a.href)
      } else if (tag === 'a' || tag === 'link' || tag === 'use') check(a.href, a.hreflang)
      if (tag === 'source') check(a.srcset)
      check(a.src)
      check(a['data-dark'])
      check(a['data-index'])
    }
    for (const child of node.childNodes ?? []) inspect(child)
  }
  inspect(parse(html))
  if (canonical !== address + pathname || alternates.size || language !== code ||
      !title || !description || headings !== 1) fail('Incomplete page metadata or outline')
}

for (const code of langs) for (const route of paths) checkPage(code, route)
for (const [url, page] of anchors.values()) {
  if (!pages.get(url.pathname)?.has(decodeURIComponent(url.hash.slice(1)))) {
    throw new Error('Missing section ' + url.href + ' linked from ' + page)
  }
}
console.log(`Verified ${total} links and assets across ${pages.size} Help pages in ${langs.length} languages`)
