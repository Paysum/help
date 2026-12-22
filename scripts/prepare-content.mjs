import { createHash } from 'node:crypto'
import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises'

const config = JSON.parse(await readFile('docs.json', 'utf8'))
const meta = {}
const listed = new Set()
const titles = new Map()
const articles = (await readdir('help')).filter((file) => file.endsWith('.mdx')).sort()

await mkdir('content/help', { recursive: true })
await mkdir('public', { recursive: true })
for (const path of ['logo', 'images', 'icons', 'fonts']) {
  await cp(path, `public/${path}`, { recursive: true })
}

await cp('fe0b128064554768baf833a6f5acd3fd.txt', 'public/fe0b128064554768baf833a6f5acd3fd.txt')
await cp('scripts/paysum-languages.js', 'public/paysum-languages.js')

for (const file of articles) {
  const source = await readFile(`help/${file}`, 'utf8')
  const title = source.match(/^title: "(.+)"$/m)?.[1]
  if (!title) throw new Error(`Missing title in ${file}`)
  titles.set(file.slice(0, -4), title)
  // The CDN caches screenshots separately from the article that links to them.
  let article = source
  for (const image of new Set(source.match(/\/images\/dashboard\/[\w/-]+(?:\.dark)?\.webp/g))) {
    const bytes = await readFile('.' + image)
    const version = createHash('sha256').update(bytes).digest('hex').slice(0, 12)
    article = article.replaceAll(image, image + '?v=' + version)
  }
  await writeFile(`content/help/${file}`, article)
}

// Older links use an article slug as the URL fragment.
await writeFile('public/legacy-links.js', `
const legacyHelpSlugs = new Set(${JSON.stringify([...titles.keys()])})

if (location.pathname === '/' || /^\\/help\\/?$/.test(location.pathname)) {
  const slug = location.hash.slice(1)
  if (legacyHelpSlugs.has(slug)) location.replace('/help/' + slug + location.search)
}
`)

function addGroup({ group, pages }) {
  const entries = pages.filter((page) => typeof page === 'string' && page.startsWith('help/'))
  if (entries.length) meta[`--${group}`] = { type: 'separator', title: group }
  for (const entry of entries) {
    const slug = entry.slice(5)
    if (!titles.has(slug)) throw new Error(`Missing article: ${entry}`)
    meta[slug] = titles.get(slug)
    listed.add(slug)
  }
  for (const child of pages.filter((page) => typeof page === 'object')) addGroup(child)
}

for (const group of config.navigation.groups) addGroup(group)
for (const [slug, title] of titles) if (!listed.has(slug)) meta[slug] = title
await writeFile('content/help/_meta.js', `export default ${JSON.stringify(meta, null, 2)}\n`)
await writeFile('content/_meta.js', 'export default { index: "Home", help: "All articles" }\n')
await writeFile('content/index.mdx', await readFile('index.mdx', 'utf8'))
await writeFile('content/help/index.mdx', [
  '---', 'title: All articles', 'description: "Browse Paysum guides for buyers and sellers, from finding an order to managing products, payments and delivery."', '---', '', '<HelpSearch />', '',
  ...Object.entries(meta).map(([key, value]) => typeof value === 'string'
    ? `- [${value.replaceAll('[', '\\[').replaceAll(']', '\\]')}](/help/${key})`
    : `\n## ${value.title}\n`),
].join('\n'))

const routes = ['', 'help', ...Array.from(titles.keys(), slug => 'help/' + slug)]
await writeFile('public/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(route => `<url><loc>https://help.paysum.io/${route}</loc></url>`),
  '</urlset>',
].join('\n'))
await writeFile('public/robots.txt', 'User-agent: *\nAllow: /\nSitemap: https://help.paysum.io/sitemap.xml\n')
