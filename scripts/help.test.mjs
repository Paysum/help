import { localizedAssets, preview } from '../app/previews.mjs'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { articles, hash, locales } from '../app/content.mjs'
import { messages } from '../app/messages.mjs'
import { context, escape, prefix } from '../app/render.mjs'
import { allGuides, guide, landing, notFound } from '../app/pages.mjs'
import { createPageRenderer } from '../app/shell.mjs'
import { sprite } from '../app/icons.mjs'

const assets = { icons: '/sprite.svg', style: '/help.css', index: '/search.json', script: '/help.js', boot: '' }
const languages = Object.keys(locales)
const sample = articles.get('add-product')

test('quoted guide titles are decoded once in navigation and headings', () => {
  const ctx = context('en', assets)
  const item = articles.get('elements-trace')
  const title = 'brand: "…" refused (Checkout Elements trace)'
  assert.equal(item.label, title)
  assert.equal(item.title, title)
  const html = createPageRenderer(ctx)(guide(ctx, item))
  assert.ok(html.includes('<h1>' + escape(title) + '</h1>'))
  assert.ok(html.includes('href="/help/elements-trace" aria-current="page">' + escape(title) + '</a>'))
})

test('each language has a complete catalog and its own searchable copy of every guide', () => {
  assert.equal(languages.length, 24)
  for (const code of languages) {
    const ctx = context(code, assets)
    if (code !== 'en') {
      for (const key of ['Choose a language', 'Open menu', 'Copy link', 'Enlarge screenshot', 'Help Center', 'Open in dashboard']) {
        assert.notEqual(ctx.get(key), key, code + ' ' + key)
      }
    }
    if (code === 'uk') assert.equal(ctx.get('Open'), 'Відкрити')
    const index = ctx.index()
    assert.equal(index.length, articles.size)
    assert.equal(new Set(index.map(([url]) => url)).size, articles.size)
    for (const [path, title, section, description, body] of index) {
      assert.ok(path.startsWith(prefix(code) + '/help/'), path)
      assert.ok(title && section && description && body, path)
    }
    for (const source of messages) {
      const value = ctx.get(source)
      if (source.includes('Discord') && ['es', 'fr', 'it', 'nl'].includes(code))
        assert.doesNotMatch(value, /\bDiscord(?:ia|es?|ant(?:e?s?|i)?)\b/i, code + ' ' + source)
      if (source.includes('Telegram') && ['it', 'de'].includes(code))
        assert.doesNotMatch(value, /\bTelegramm/i, code + ' ' + source)
      assert.ok(!/\{\{\s*\d+\s*\}\}/.test(value), code + ' ' + source)
      for (const token of source.match(/Authorization: Bearer sk_…|\b[A-Za-z0-9]+_[A-Za-z0-9_]*\b/g) ?? [])
        assert.ok(value.includes(token), code + ' changed ' + token + ' in ' + source)
      if (code !== 'en' && /[A-Za-z]+\s+[A-Za-z]+/.test(source))
        assert.notEqual(value, source, code + ' ' + source)
    }
  }
})

test('all localized footers use the current company and mailing address', () => {
  for (const code of languages) {
    const ctx = context(code, assets)
    const html = createPageRenderer(ctx)(guide(ctx, sample))
    assert.ok(html.includes('<strong>NELSEC LLC</strong><br>VAT no. 43-2974952<br>42 Wooten Cove Rd<br>Weaverville, NC 28787<br>US'), code)
    assert.match(html, /© \d{4} NELSEC LLC/, code)
  }
})

test('localized HTML and navigation work before any client JavaScript runs', () => {
  const ctx = context('sv', assets)
  const renderPage = createPageRenderer(ctx)
  const html = renderPage(guide(ctx, sample))
  assert.match(html, /<html lang="sv" dir="ltr">/)
  assert.match(html, /<h1>Lägg till en produkt/)
  assert.match(html, /Gör så här/)
  assert.match(html, /Ny produkt/)
  assert.match(html, /href="https:\/\/dashboard\.paysum\.io\/sv\/products/)
  assert.match(html, /data-country="se"/)
  assert.ok(!html.includes('Open Products') && !html.includes('Sell license keys, accounts'))
  assert.match(renderPage(notFound(ctx)), /name="robots" content="noindex"/)
  assert.ok(!renderPage(notFound(ctx)).includes('rel="alternate"'))
  assert.throws(() => context('constructor', assets), /Unsupported language/)
  assert.throws(() => ctx.t('Unregistered text'), /Unlisted text/)
})

test('language choices keep the page, use packaged flags and point to real alternate URLs', () => {
  const ctx = context('ar', assets)
  const renderPage = createPageRenderer(ctx)
  const html = renderPage(guide(ctx, sample))
  assert.match(html, /<html lang="ar" dir="rtl">/)
  const choices = [...html.matchAll(/<a lang="([^"]+)" hreflang="[^"]+" href="([^"]+)"[^>]*>\s*<img [^>]+data-country="([^"]+)"/g)]
  assert.deepEqual(choices.map(([, code]) => code), languages)
  for (const [, code, path, flag] of choices) {
    assert.equal(path, prefix(code) + '/help/add-product')
    assert.ok(html.includes('hreflang="' + code + '" href="https://help.paysum.io' + path + '"'))
    assert.match(flag, /^[a-z]{2}$/)
    const svg = readFileSync(`icons/flags/${flag}.svg`, 'utf8')
    assert.match(svg, /^<svg /)
    assert.ok(html.includes(`src="/icons/flags/${flag}.svg?v=${hash(svg)}"`))
  }
  assert.equal(new Set(choices.map(m => m[3])).size, languages.length)
})

test('guides preserve each link, code snippet and screenshot, with no untranslated headings', () => {
  for (const code of languages) {
    const ctx = context(code, assets)
    for (const item of articles.values()) {
      const { body } = guide(ctx, item)
      for (const block of item.blocks) {
        for (const link of block.links ?? []) assert.ok(body.includes('href="' + ctx.url(link) + '"'), link)
        for (const [, value] of block.text.matchAll(/`([^`]+)`/g)) {
          assert.ok(ctx.get(block.text).includes('`' + value + '`'), item.slug)
        }
        const media = block.kind === 'image' ? block : block.image
        if (media) {
          const shot = preview(code, media)
          assert.ok(body.includes(shot.src) && body.includes(shot.dark), item.slug)
          if (code !== 'en') {
            assert.ok(!body.includes(media.src) && !body.includes(media.dark), item.slug)
            for (const url of [shot.src, shot.dark]) {
              assert.ok(url.startsWith(prefix(code) + '/_paysum/previews/'), url)
              assert.ok(localizedAssets.has(url.split('?')[0]), url)
              assert.match(url, /[?]v=[a-f0-9]{12}$/)
            }
            assert.ok(shot.width && shot.height && shot.darkWidth && shot.darkHeight)
          }
          assert.ok(body.includes('alt="' + ctx.t(media.text) + '"'), item.slug)
        }
      }
      if (item.blocks.some(b => b.text === item.description)) {
        const header = body.split('<header>')[1].split('</header>')[0]
        assert.ok(!header.includes('<p>'), item.slug)
      }
    }
  }
})

test('every shell icon exists and untrusted markup stays text', () => {
  const ctx = context('en', assets)
  const renderPage = createPageRenderer(ctx)
  const ids = new Set([...sprite().matchAll(/<symbol id="([^"]+)"/g)].map(m => m[1]))
  for (const page of [landing(ctx), allGuides(ctx), guide(ctx, sample), notFound(ctx)]) {
    const html = renderPage(page)
    for (const [, id] of html.matchAll(/<use href="[^"]+#([^"]+)"/g)) assert.ok(ids.has(id), id)
  }
  assert.equal(escape('<link a="b">&'), '&lt;link a=&quot;b&quot;&gt;&amp;')
  assert.throws(() => ctx.url('javascript:alert(1)'), /Invalid protocol/)
  assert.throws(() => ctx.url('//example.org/'))
})

test('buyer recovery guides keep order lookup, downloads and seller links in the reader’s language', () => {
  for (const code of languages) {
    const ctx = context(code, assets)
    const suffix = code === 'en' ? '' : '?lang=' + code.toLowerCase()
    const article = slug => guide(ctx, articles.get(slug)).body.split('<div class="prose">')[1].split('<nav class="pagination"')[0]
    const find = article('find-my-order')
    const refund = article('request-refund')
    const pending = article('order-not-completed')
    const discord = article('discord-roles')
    for (const body of [find, refund, pending, discord]) {
      assert.ok(body.includes('href="https://customers.paysum.io/orders' + suffix + '"'), code)
    }
    assert.ok(find.includes('href="https://customers.paysum.io/downloads' + suffix + '"'), code)
    assert.ok(find.includes('href="https://checkout.paysum.io/' + suffix + '"'), code)
    assert.ok(find.includes('href="' + prefix(code) + '/help/discord-roles#fix-a-missing-role"'), code)
    assert.ok(discord.includes('id="fix-a-missing-role"'), code)
    assert.ok(refund.includes('href="' + prefix(code) + '/help/find-my-order"'), code)
    assert.ok(pending.includes('href="' + prefix(code) + '/help/find-my-order"'), code)
    assert.ok(pending.includes('href="https://dashboard.paysum.io' + prefix(code) + '/orders"'), code)
    assert.ok(pending.includes('href="https://docs.paysum.io' + prefix(code) + '/orders#find-a-delivered-item-inside-an-invoice"'), code)
  }
})

test('a pending Cash App order is searchable and links to the correct buyer and seller instructions', () => {
  for (const code of languages) {
    const ctx = context(code, assets)
    const page = articles.get('cash-app-pending')
    const body = guide(ctx, page).body.split('<div class="prose">')[1].split('<nav class="pagination"')[0]
    const path = prefix(code) + '/help/' + page.slug
    const row = ctx.index().find(item => item[0] === path)
    assert.ok(row && row[1].includes('Cash App') && row[4].includes('$cashtag'), code)
    assert.ok(body.includes('href="https://customers.paysum.io/orders' + (code === 'en' ? '' : '?lang=' + code.toLowerCase()) + '"'), code)
    assert.ok(body.includes('href="https://docs.paysum.io' + prefix(code) + '/cash-app-and-venmo"'), code)
    assert.ok(body.includes('Gmail') && body.includes('Square'), code)
    for (const source of ['order-not-completed', 'manual-payments']) {
      const content = guide(ctx, articles.get(source)).body.split('<div class="prose">')[1].split('<nav class="pagination"')[0]
      assert.ok(content.includes('href="' + path + '"'), source + ' ' + code)
    }
  }
})

test('crypto guides keep all charge currencies searchable and link to local withdrawal instructions', () => {
  const overview = articles.get('crypto-coins')
  const payout = articles.get('withdraw')
  for (const code of languages) {
    const ctx = context(code, assets)
    const page = guide(ctx, overview).body
    const row = ctx.index().find(([url]) => url === ctx.articlePath(overview))
    for (const ticker of ['BTC', 'LTC', 'ETH', 'SOL', 'USDC', 'USDT', 'DAI', 'PYUSD', 'USDP',
      'WBTC', 'LINK', 'UNI', 'AAVE', 'GRT', 'SHIB', 'PEPE']) {
      assert.ok(page.includes(ticker) && row[4].includes(ticker), code + ' ' + ticker)
    }
    assert.ok(page.includes('ERC-20') && page.includes('12'), code)
    assert.ok(page.includes('href="' + ctx.articlePath(payout) + '"'), code)
    const withdrawals = guide(ctx, payout).body
    assert.ok(withdrawals.includes('ERC-20') && withdrawals.includes('ETH'), code)
  }
})
