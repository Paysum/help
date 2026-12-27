import { assetUrl, locales, topics } from './content.mjs'
import { topicIcons } from './icons.mjs'
import { groups, socials } from './footer.mjs'
import { prefix, escape, address } from './render.mjs'

const flags = {
  en: 'us', sv: 'se', 'pt-BR': 'br', da: 'dk', nb: 'no', vi: 'vn', ja: 'jp', ko: 'kr',
  'zh-Hans': 'cn', 'zh-Hant': 'tw', ar: 'sa', hi: 'in', uk: 'ua',
}
function flag(code, lazy = false) {
  const country = flags[code] || code
  return `<img class="flag" width="20" height="15" alt="" data-country="${country}"
    src="${assetUrl('/icons/flags/' + country + '.svg')}"${lazy ? ' loading="lazy"' : ''}>`
}

const brand = `<span class="brand"><img class="light" src="/logo/light.svg" width="100" height="22" alt="Paysum">
  <img class="dark" src="/logo/dark.svg" width="100" height="22" alt="Paysum"></span>`
const support = 'https://feedback.paysum.io/?support=1'

function sidebar({ t, icon, path, articlePath, url, assets }, page) {
  function row(route, title, symbol) {
    return `<a class="nav-row" href="${path(route)}" ${page.route === route ? 'aria-current="page"' : ''}>
      ${icon(symbol, 17)}<span>${t(title)}</span></a>`
  }
  function section(topic, nested = false) {
    const current = page.topic === topic || page.topic?.parent === topic
    return `<details data-topic="${topic.id}" ${current ? 'open' : ''}>
      <summary class="nav-row">${nested ? '' : icon(topicIcons[topic.id], 17)}
        <span>${t(topic.title)}</span>${icon('ChevronRight', 15, 'expander')}</summary>
      <div class="children">
      ${topic.groups.map(item => section(item, true)).join('')}
      ${topic.guides.map(item => `<a class="nav-row" href="${articlePath(item)}" ${
        item === page.item ? 'aria-current="page"' : ''}>${t(item.label)}</a>`).join('')}
      </div>
    </details>`
  }
  return `<div id="sidebar-content">
    <div class="sidebar-head">
      <a class="brand-label" href="${path('/')}">${brand}<span>${t('Help Center')}</span></a>
      <button type="button" class="icon-button mobile" data-dismiss aria-label="${t('Close menu')}">${icon('X', 20)}</button>
    </div>
    <nav id="topics" aria-label="${t('Help topics')}">
      ${row('/', 'Home', 'Home')}${row('/help', 'All articles', 'Library')}
      <h2>${t('Topics')}</h2>
      ${topics.map(topic => section(topic)).join('')}
      <h2>${t('Resources')}</h2>
      <a class="nav-row" href="${url('https://docs.paysum.io/')}">${icon('BookOpen', 17)}<span>${t('Documentation')}</span>${icon('ArrowUpRight', 15, 'direction')}</a>
      <a class="nav-row" href="https://status.paysum.io/">${icon('Clock', 17)}<span>${t('System status')}</span>${icon('ArrowUpRight', 15, 'direction')}</a>
    </nav>
    <div class="sidebar-foot">
      <a class="button secondary" href="${support}">${icon('Headphones')}${t('Contact support')}</a>
      <a class="button primary mobile" href="${url('https://dashboard.paysum.io/')}">${t('Dashboard')}${icon('ArrowUpRight', 16, 'direction')}</a>
    </div>
  </div>`
}

function bar({ t, code, icon, path, url }) {
  return `<header class="topbar">
    <button class="button secondary square desktop" type="button" id="toggle-nav" aria-controls="sidebar"
      aria-expanded="true" aria-label="${t('Collapse sidebar')}" data-expand="${t('Expand sidebar')}"
      data-collapse="${t('Collapse sidebar')}">${icon('PanelLeft', 17)}</button>
    <button class="icon-button mobile" type="button" aria-controls="drawer" data-show="drawer" aria-label="${t('Open menu')}">${icon('Menu', 21)}</button>
    <a class="mobile" href="${path('/')}" aria-label="Paysum · ${t('Help Center')}">${brand}</a>
    <button class="button secondary search-button desktop" type="button" data-show="search" aria-keyshortcuts="Control+k Meta+k">
      ${icon('Search')}<span>${t('Search Help…')}</span><kbd dir="ltr">⌘ K</kbd>
    </button>
    <div class="tools">
      <button type="button" class="icon-button mobile" data-show="search" aria-label="${t('Search')}">${icon('Search', 20)}</button>
      <button type="button" class="icon-button" data-show="themes" aria-label="${t('Change theme')}" title="${t('Change theme')}">
        ${icon('Sun', 18, 'light')}${icon('Moon', 18, 'dark')}
      </button>
      <button type="button" class="button secondary language" data-show="languages" data-language-button
        aria-label="${t('Language')} · ${escape(locales[code])}" title="${t('Language')}">${flag(code)}
        <span class="desktop" lang="${code}">${escape(locales[code])}${icon('ChevronDown', 14)}</span></button>
      <a class="button primary desktop" href="${url('https://dashboard.paysum.io/')}">${t('Dashboard')} ${icon('ArrowUpRight', 16, 'direction')}</a>
    </div>
  </header>`
}

function footer({ t, url, icon, code }) {
  return `<footer data-pagefind-ignore>
    <div class="footer-grid">
      <section><a href="${url('https://paysum.io/')}">${brand}</a>
        <p>${t('Hosted storefronts for license keys, digital downloads and Discord roles.')}</p>
        <address dir="ltr"><strong>NELSEC LLC</strong><br>VAT no. 43-2974952<br>42 Wooten Cove Rd<br>Weaverville, NC 28787<br>US</address>
      </section>
      ${Object.entries(groups).map(([name, links]) => `<nav aria-label="${t(name)}">
        <h2>${t(name)}</h2>${Object.entries(links).map(([label, target]) =>
          `<a href="${url(new URL(target, 'https://paysum.io').href)}">${t(label)}</a>`).join('')}
      </nav>`).join('')}
    </div>
    <div class="footer-row">
      <span>© ${new Date().getUTCFullYear()} NELSEC LLC</span>
      <button type="button" data-show="languages" aria-label="${t('Language')} · ${escape(locales[code])}">${flag(code)}${escape(locales[code])}${icon('ChevronDown', 14)}</button>
      <span class="spacer"></span>
      ${socials.map(({ label, href, path }) => `<a class="social" aria-label="${label}" href="${href}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${path}"/></svg>
      </a>`).join('')}
      <a id="status" href="https://status.paysum.io/" data-operational="${t('All systems normal')}"
        data-degraded="${t('Degraded performance')}" data-downtime="${t('Service disruption')}">${t('System status')}</a>
    </div>
  </footer>`
}

function controls({ t, icon, code, assets, path, articlePath }, route) {
  function close() {
    return `<button type="button" class="icon-button" data-dismiss aria-label="${t('Close')}">${icon('X', 18)}</button>`
  }
  return `<dialog id="drawer" aria-label="${t('Help topics')}"></dialog>
    <dialog id="languages" aria-labelledby="languages-title">
      <div class="dialog-bar"><h2 id="languages-title">${t('Choose a language')}</h2>${close()}</div>
      <div class="language-grid">
        ${Object.entries(locales).map(([key, name]) =>
          `<a lang="${key}" hreflang="${key}" href="${prefix(key) + route}" ${key === code ? 'aria-current="true"' : ''}>
            ${flag(key, true)}<span dir="auto">${escape(name)}</span>${key === code ? icon('Check') : ''}</a>`).join('')}
      </div>
    </dialog>
    <dialog id="themes" aria-labelledby="themes-title">
      <div class="dialog-bar"><h2 id="themes-title">${t('Change theme')}</h2>${close()}</div>
      <div class="theme-options">
        ${[['Light', 'Sun'], ['Dark', 'Moon'], ['System', 'Monitor']].map(([label, image]) =>
          `<button type="button" data-theme-value="${label.toLowerCase()}">${icon(image, 18)}${t(label)}${icon('Check', 16, 'checked')}</button>`).join('')}
      </div>
    </dialog>
    <dialog id="search" aria-label="${t('Search articles')}" data-index="${assets.index}">
      <div class="dialog-bar">
        ${icon('Search', 19)}<input type="search" autofocus id="query" placeholder="${t('Search articles, topics and questions…')}"
          role="combobox" aria-controls="results" aria-label="${t('Search articles')}" aria-expanded="true" aria-autocomplete="list" spellcheck="false" autocomplete="off">
        ${close()}
      </div>
      <div id="search-message" role="status" data-loading="${t('Searching…')}" data-heading="${t('Popular guides')}" data-results="${t('Search results')}"
        data-empty="${t('No articles found')}" data-error="${t('Search is unavailable.')}"></div>
      <div id="results" role="listbox" aria-label="${t('Search results')}"></div>
      <template id="result"><a role="option" tabindex="-1">${icon('FileText', 18)}<span><strong></strong><small></small></span>${icon('CornerDownLeft', 16, 'direction')}</a></template>
      <div id="search-empty" hidden><p>${t('Try another search or browse all articles.')}</p>
        <a class="button secondary" href="${path('/help')}">${t('All articles')}${icon('ArrowRight', 16, 'direction')}</a></div>
      <button type="button" class="button secondary" id="retry" hidden>${icon('RefreshCw')}${t('Try again')}</button>
      <div class="search-hints"><kbd>↑</kbd><kbd>↓</kbd>${t('Navigate')}<kbd>↵</kbd>${t('Open')}<kbd>Esc</kbd>${t('Close')}</div>
    </dialog>
    <dialog id="viewer" aria-label="${t('Screenshot viewer')}">
      <div class="dialog-bar"><span></span><button type="button" class="icon-button" id="zoom" aria-label="${t('Zoom in')}"
        data-in="${t('Zoom in')}" data-out="${t('Fit to window')}">${icon('ZoomIn', 19)}${icon('ZoomOut', 19)}</button>${close()}</div>
      <div class="viewer-image"></div>
    </dialog>
    <dialog id="copy" aria-label="${t('Copy link')}">
      <div class="dialog-bar"><h2>${t('Copy this link')}</h2>${close()}</div>
      <input type="text" aria-label="${t('Copy link')}" readonly dir="ltr">
    </dialog>`
}

// The three links follow the same translated directory and section as the article.
function breadcrumb({ path, get }, item, canonical) {
  if (!item) return ''
  const directory = address + path('/help')
  const entries = [
    [get('All articles'), directory],
    [get(item.topic.title), directory + '#' + item.topic.id],
    [get(item.title), canonical],
  ]
  const data = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: entries.map(([name, item], index) => ({
      '@type': 'ListItem', position: index + 1, name, item,
    })),
  }).replaceAll('<', '\\u003c')
  return `<script type="application/ld+json">${data}</script>`
}

// Only the navigation state, article and language links depend on the route.
export function createPageRenderer(ctx) {
  const topbar = bar(ctx)
  const bottom = footer(ctx)
  return page => renderPage(ctx, page, topbar, bottom)
}

function renderPage(ctx, page, topbar, bottom) {
  const { code, t, path, assets } = ctx
  const route = page.route
  const title = t(page.title) + (route === '/' ? '' : ' · ' + t('Help Center') + ' | Paysum')
  const description = t(page.description)
  const canonical = address + path(route)
  const locale = code.split('-')[0] + '_' + (flags[code] || code).toUpperCase()
  const image = address + '/images/sharing/v1/' + code.toLowerCase() + '.png'
  const imageAlt = t('Paysum Help Center')
  return `<!doctype html>
<html lang="${code}" dir="${code === 'ar' ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${title}</title><meta name="description" content="${description}">
  <meta name="google-site-verification" content="wwzxoGx7oUU2KAQJ7HD2ys4OWHA2sZEEngN0BNJtfwk">
  <meta name="msvalidate.01" content="2C127B89DE3B15C48CEFA0B5152D33B9">
  <meta name="application-name" content="${t('Help Center')}">
  <link rel="icon" href="/logo/favicon.png">
  <link rel="canonical" href="${canonical}">
  ${page.missing ? '<meta name="robots" content="noindex">' : [...Object.keys(locales), 'x-default'].map(lang =>
    `<link rel="alternate" hreflang="${lang}" href="${address + (lang === 'x-default' ? '' : prefix(lang)) + route}">`).join('')}
  <meta property="og:url" content="${canonical}"><meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}"><meta property="og:site_name" content="Paysum">
  <meta property="og:locale" content="${locale}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${imageAlt}">
  <meta property="og:type" content="${page.item ? 'article' : 'website'}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${image}">
  <meta name="twitter:image:alt" content="${imageAlt}">
  ${breadcrumb(ctx, page.item, canonical)}
  <script>${assets.boot}</script>
  <link rel="preload" href="/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${assets.style}">
  <script defer src="${assets.script}"></script>
</head>
<body id="top">
  <a class="skip" href="#main">${t('Skip to content')}</a>
  <aside id="sidebar" aria-label="${t('Help Center')}">${sidebar(ctx, page)}</aside>
  <div class="workspace">
    ${topbar}
    <main id="main" tabindex="-1">${page.body}</main>
    ${bottom}
  </div>
  ${controls(ctx, route)}
</body></html>`
}
