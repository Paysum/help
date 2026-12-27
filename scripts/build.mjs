import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'node:fs'
import { articles, locales, sections, hash } from '../app/content.mjs'
import { address, context, prefix } from '../app/render.mjs'
import { sprite } from '../app/icons.mjs'
import { createPageRenderer } from '../app/shell.mjs'
import { allGuides, featured, guide, landing, notFound } from '../app/pages.mjs'

const source = path => readFileSync(path, 'utf8')
const codes = Object.keys(locales)
const languages = process.argv.includes('--english') ? ['en'] : codes
const verification = 'fe0b128064554768baf833a6f5acd3fd.txt'
const boot = source('app/boot.js')
  .replace('__LOCALES__', JSON.stringify(codes))
  .replace('__SLUGS__', JSON.stringify([...articles.keys()]))
  .replace('__TOPICS__', JSON.stringify(sections.map(t => t.id)))
const routes = ['', 'help', ...Array.from(articles.keys(), slug => 'help/' + slug)]

rmSync('out', { recursive: true, force: true })
mkdirSync('out/assets', { recursive: true })
for (const path of ['logo', 'images', 'icons', 'fonts', verification]) cpSync(path, 'out/' + path, { recursive: true })

function asset(name, ext, data) {
  const path = '/assets/' + name + '.' + hash(data) + '.' + ext
  writeFileSync('out' + path, data)
  return path
}
const shared = {
  boot, icons: asset('symbols', 'svg', sprite()), style: asset('help', 'css', source('app/theme.css')),
  script: asset('help', 'js', source('app/client.js')),
}

for (const code of languages) {
  const base = 'out' + prefix(code)
  mkdirSync(base + '/help', { recursive: true })
  const ctx = context(code, { ...shared })
  const ranked = new Map(featured.map((slug, index) => [ctx.path('/help/' + slug), index]))
  const items = ctx.index().sort(([a], [b]) => (ranked.get(a) ?? 100) - (ranked.get(b) ?? 100))
  ctx.assets.index = asset('search-' + code.toLowerCase(), 'json', JSON.stringify(items))
  const renderPage = createPageRenderer(ctx)
  function exportPage(page) {
    const html = renderPage(page)
    writeFileSync(base + (page.route === '/' ? '/index' : page.route) + '.html', html)
  }
  exportPage(landing(ctx))
  exportPage(allGuides(ctx))
  for (const article of articles.values()) exportPage(guide(ctx, article))
  exportPage(notFound(ctx))
}

function sitemap(name, langs) {
  const urls = langs.flatMap(code => routes.map(route => address + prefix(code) + '/' + route))
  writeFileSync('out/' + name, [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(url => '<url><loc>' + url + '</loc></url>'), '</urlset>', '',
  ].join('\n'))
}
sitemap('sitemap.xml', ['en'])
sitemap('sitemap-languages.xml', languages.slice(1))
writeFileSync('out/robots.txt', [
  'User-agent: *', 'Allow: /', 'Sitemap: ' + address + '/sitemap.xml',
  'Sitemap: ' + address + '/sitemap-languages.xml', '',
].join('\n'))
console.log('Generated', routes.length * languages.length, 'pages in', languages.length, 'languages')
