import { parse } from 'parse5'
import { readFile, stat } from 'node:fs/promises'
import { resolve, sep } from 'node:path'

const origin = 'https://help.paysum.io'
const out = resolve('out')
const sitemap = await readFile(resolve(out, 'sitemap.xml'), 'utf8')
const pages = new Map()
const edges = []
const assets = new Set()

function inspect(node, page, ids) {
  const attrs = Object.fromEntries((node.attrs ?? []).map(({ name, value }) => [name, value]))
  if (attrs.id) ids.add(attrs.id)
  const target = node.tagName === 'a' ? attrs.href : node.tagName === 'img' ? attrs.src : null
  if (target) {
    const url = new URL(target, page)
    if (url.origin === origin) edges.push({ page, url })
  }
  for (const child of node.childNodes ?? []) inspect(child, page, ids)
}

for (const [, link] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
  const url = new URL(link)
  const file = resolve(out, (url.pathname.slice(1) || 'index') + '.html')
  if (url.origin !== origin || !file.startsWith(out + sep) || pages.has(url.pathname))
    throw new Error('Invalid or duplicate Help sitemap entry ' + link)
  const ids = new Set()
  inspect(parse(await readFile(file, 'utf8')), link, ids)
  pages.set(url.pathname, ids)
}
if (!pages.has('/') || !pages.has('/help')) throw new Error('Missing Help directory')

const errors = []
for (const { page, url } of edges) {
  const ids = pages.get(url.pathname)
  if (ids) {
    if (url.hash && !ids.has(decodeURIComponent(url.hash.slice(1)))) errors.push([page, url.href])
    continue
  }
  if (assets.has(url.pathname)) continue
  const path = resolve(out, decodeURIComponent(url.pathname.slice(1)))
  if (!path.startsWith(out + sep) || !(await stat(path).catch(() => null))?.isFile())
    errors.push([page, url.href])
  else assets.add(url.pathname)
}

if (errors.length) throw new Error(`${errors.length} broken Help links\n` +
  errors.slice(0, 10).map(pair => pair.join(' → ')).join('\n'))
console.log(`Verified ${edges.length} internal links and images across ${pages.size} Help pages`)
