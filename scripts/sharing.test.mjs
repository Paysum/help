import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { articles, locales } from '../app/content.mjs'
import { guide, landing, notFound } from '../app/pages.mjs'
import { address, context, escape, prefix } from '../app/render.mjs'
import { createPageRenderer } from '../app/shell.mjs'

const assets = { icons: '/sprite.svg', style: '/help.css', index: '/search.json', script: '/help.js', boot: '' }
const sharePath = code => '/images/sharing/v1/' + code.toLowerCase() + '.png'
const json = /<script type="application\/ld\+json">([^<]+)<\/script>/

test('links preview the localized Help Center and article path', () => {
  const regions = { en: 'US', sv: 'SE', 'zh-Hans': 'CN', 'zh-Hant': 'TW', 'pt-BR': 'BR', ar: 'SA' }
  for (const code of Object.keys(locales)) {
    const ctx = context(code, { ...assets })
    const render = createPageRenderer(ctx)
    const page = articles.get('find-my-order')
    const html = render(guide(ctx, page))
    const directory = address + prefix(code) + '/help'
    const current = directory + '/' + page.slug
    const locale = html.match(/property="og:locale" content="([a-z]+_[A-Z]+)"/)?.[1]
    assert.equal(locale?.split('_')[0], code.split('-')[0])
    if (regions[code]) assert.equal(locale.split('_')[1], regions[code])
    for (const tag of ['property="og:image', 'name="twitter:image']) {
      assert(html.includes(tag + '" content="' + address + sharePath(code) + '"'), code)
      assert(html.includes(tag + ':alt" content="' + ctx.t('Paysum Help Center') + '"'), code)
    }
    const graph = JSON.parse(html.match(json)[1])
    assert.equal(graph['@type'], 'BreadcrumbList')
    assert.deepEqual(graph.itemListElement.map(e => [e.position, e.name, e.item]), [
      [1, ctx.get('All articles'), directory],
      [2, ctx.get(page.topic.title), directory + '#' + page.topic.id],
      [3, ctx.get(page.title), current],
    ])
    for (const step of graph.itemListElement) assert(html.includes('>' + escape(step.name) + '<') || html.includes(escape(step.name) + '</a>'))
    assert(!json.test(render(landing(ctx))))
    assert(!json.test(render(notFound(ctx))))
  }
})

test('translated article titles stay text inside the JSON block', () => {
  const ctx = context('en', assets)
  const sample = articles.get('find-my-order')
  const title = 'Files & keys </script> — “Orders”'
  const get = source => source === sample.title ? title : ctx.get(source)
  const html = createPageRenderer({ ...ctx, get })(guide(ctx, sample))
  assert.equal(JSON.parse(html.match(json)[1]).itemListElement.at(-1).name, title)
})

test('each shipped preview is a 1200 by 630 PNG', () => {
  for (const code of Object.keys(locales)) {
    const image = readFileSync('.' + sharePath(code))
    assert.equal(image.readUInt32BE(0), 0x89504e47)
    assert.equal(image.readUInt32BE(16), 1200)
    assert.equal(image.readUInt32BE(20), 630)
  }
})
