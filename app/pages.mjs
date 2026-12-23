import { preview } from './previews.mjs'
import { articles, topics, home, directory } from './content.mjs'
import { illustration, topicIcons } from './icons.mjs'

const shortcuts = [
  ['find-my-order', 'order', 'Find my order', 'Track a payment or find a download.'],
  ['create-store', 'store', 'Create a store', 'Set up your first product and start selling.'],
  ['turn-on-payments', 'payments', 'Accept payments', 'Choose how customers can pay.'],
  ['account', 'account', 'Account access', 'Get back into your account.'],
]
export const featured = ['request-refund', 'add-product', 'custom-domain', 'discord-roles', 'orders', 'sell-file', 'import', 'team']
const help = 'https://feedback.paysum.io/?support=1'

function heading({ t, icon }, title, description) {
  return `<div class="page-heading">
    <div><h1>${t(title)}</h1><p>${t(description)}</p></div>
    <a class="button secondary" href="${help}">${icon('Headphones')}${t('Contact support')}</a>
  </div>`
}

function guideLink({ t, icon, articlePath }, guide, long = false) {
  return `<a class="guide-link" href="${articlePath(guide)}">${icon('FileText')}
    <span>${t(long ? guide.title : guide.label)}</span>${icon('ChevronRight', 15, 'direction')}</a>`
}

export function landing(ctx) {
  const { t, icon, path, articlePath, num } = ctx
  return { ...home, route: '/', body: `<article class="overview">
    ${heading(ctx, 'How can we help?', 'Find an order or get help running your store.')}
    <button class="mobile button secondary mobile-search" type="button" data-show="search">
      ${icon('Search', 18)}${t('Search articles, topics and questions…')}
    </button>
    <div class="shortcuts">
      ${shortcuts.map(([slug, art, label, description]) => `<a class="card shortcut" href="${articlePath(articles.get(slug))}">
        <div class="illustration-box">${illustration(art)}</div>
        <div><h2>${t(label)}</h2><p>${t(description)}</p></div>
        ${icon('ArrowRight', 17, 'direction')}
      </a>`).join('')}
    </div>
    <div class="panels">
      <section class="card">
        <div class="card-header">
          <h2>${icon('Library', 17)}${t('Browse topics')}</h2>
          <a href="${path('/help')}">${t('All articles')}${icon('ArrowRight', 15, 'direction')}</a>
        </div>
        <div class="topic-grid">
          ${topics.map(topic => `<a href="${path('/help')}#${topic.id}">
            ${icon(topicIcons[topic.id], 18)}<span>${t(topic.title)}</span>
            <small>${num(topic.guides.length || topic.groups.reduce((n, item) => n + item.guides.length, 0))}</small></a>`).join('')}
        </div>
      </section>
      <section class="card">
        <div class="card-header"><h2>${icon('BookMarked', 17)}${t('Popular guides')}</h2></div>
        <div class="popular">${featured.slice(0, 6).map(slug => guideLink(ctx, articles.get(slug), true)).join('')}</div>
      </section>
    </div>
    <div class="help-row"><div>${icon('LifeBuoy', 18)}<h2>${t('Need more help?')}</h2></div>
      <a href="${help}">${t('Contact support')}${icon('ArrowUpRight', 15, 'direction')}</a>
    </div>
  </article>` }
}

export function allGuides(ctx) {
  const { t, icon, path, num } = ctx
  function section(topic, nested = false) {
    return `<section id="${topic.id}" class="${nested ? 'subgroup' : 'card group'}">
      ${nested ? `<h3>${t(topic.title)}</h3>` :
        `<div class="card-header"><h2>${icon(topicIcons[topic.id], 18)}${t(topic.title)}</h2></div>`}
      <div class="listing">${topic.guides.map(item => guideLink(ctx, item, true)).join('')}</div>
      ${topic.groups.map(item => section(item, true)).join('')}
    </section>`
  }
  return { ...directory, route: '/help', body: `<article class="directory">
    ${heading(ctx, directory.title, directory.description)}
    <div class="directory-tools">
      <label class="filter">${icon('Search', 17)}
        <input type="search" placeholder="${t('Filter articles')}" aria-label="${t('Filter articles')}" autocomplete="off">
      </label>
      <span role="status" id="matches" aria-live="polite">${num(articles.size)}</span>
    </div>
    <div class="card empty-list" hidden>
      ${icon('SearchX', 26)}<h2>${t('No articles found')}</h2>
      <button class="button secondary" type="button" id="clear-filter">${t('Clear search')}</button>
    </div>
    ${topics.map(topic => section(topic)).join('')}
    <a class="return-top" href="#top">${icon('ArrowUp', 15)}${t('Back to top')}</a>
  </article>` }
}

function screenshot({ t, icon, code }, original) {
  const image = preview(code, original)
  return `<figure>
    <a class="screenshot" data-image href="${image.src}" data-dark="${image.dark}"
      aria-label="${t('Enlarge screenshot')} · ${t(image.text)}" target="_blank" rel="noopener">
      <picture><source media="(prefers-color-scheme: dark)" srcset="${image.dark}" width="${image.darkWidth ?? image.width}" height="${image.darkHeight ?? image.height}">
        <img src="${image.src}" alt="${t(image.text)}" loading="lazy" decoding="async" width="${image.width}" height="${image.height}">
      </picture>
      <span>${icon('Expand', 15)}</span>
    </a>
    ${image.caption ? `<figcaption>${t(image.caption)}</figcaption>` : ''}
  </figure>`
}

function prose(ctx, blocks) {
  const { t, icon, inline, url, num } = ctx
  let html = '', lastStep = null
  for (const block of blocks) {
    if (lastStep && (block.kind !== 'step' || block.number !== lastStep + 1)) {
      html += '</ol>'
      lastStep = null
    }
    switch (block.kind) {
      case 'heading':
        html += `<h2 id="${block.id}"><a href="#${block.id}">${t(block.text)}${icon('Link', 16)}</a></h2>`
        break
      case 'step':
        if (!lastStep) html += `<ol start="${block.number}" role="list">`
        html += `<li><span class="step-number" aria-hidden="true">${num(block.number)}</span>
          <div>${inline(block)}${block.image ? screenshot(ctx, block.image) : ''}</div></li>`
        lastStep = block.number
        break
      case 'action':
        html += `<a class="button secondary guide-action" href="${url(block.links[0])}">${t(block.text)}${icon('ArrowUpRight', 16, 'direction')}</a>`
        break
      case 'note':
        html += `<aside class="notice">${icon('Info', 18)}<p>${inline(block)}</p></aside>`
        break
      case 'paragraph':
        html += `<p>${inline(block)}</p>`
        break
      case 'image':
        html += screenshot(ctx, block)
        break
      default: throw new Error('Unsupported article block')
    }
  }
  return html + (lastStep ? '</ol>' : '')
}

export function guide(ctx, item) {
  const { t, icon, path, articlePath, url } = ctx
  const { topic, blocks } = item
  const headings = blocks.filter(b => b.kind === 'heading')
  const target = blocks.find(b => b.kind === 'action' && /^https:\/\/(?:dashboard\.paysum\.io\/|paysum\.io\/dashboard\/)/.test(b.links[0]))
  const repeated = blocks.some(block => block.text === item.description)
  const section = path('/help') + '#' + topic.id
  const related = topic.guides.filter(guide => guide !== item)
  const position = topic.guides.indexOf(item)
  function jump(direction, other) {
    return other ? `<a href="${articlePath(other)}" rel="${direction === 'Previous' ? 'prev' : 'next'}">
      ${icon(direction === 'Previous' ? 'ArrowLeft' : 'ArrowRight', 16, 'direction')}
      <span><small>${t(direction)}</small>${t(other.label)}</span></a>` : ''
  }
  return { ...item, item, route: '/help/' + item.slug, body: `<div class="reading">
    <div class="reading-main">
      <div class="crumbs">
        <a class="desktop" href="${path('/help')}">${t('All articles')}</a>${icon('ChevronRight', 14, 'direction desktop')}
        <a href="${section}">${icon('ArrowLeft', 15, 'direction mobile')}${t(topic.title)}</a>
        <button id="copy-link" type="button" data-link="${t('Copy link')}" data-done="${t('Link copied')}"
          aria-label="${t('Copy link')}" title="${t('Copy link')}">${icon('Link', 15)}${icon('Check', 15)}
          <span aria-live="polite">${t('Copy link')}</span></button>
      </div>
      <article class="card guide">
        <header><h1>${t(item.title)}</h1>${repeated ? '' : `<p>${t(item.description)}</p>`}
          ${target ? `<a class="button secondary guide-target" href="${url(target.links[0])}">${t(target.text)}
            ${icon('ArrowUpRight', 15, 'direction')}</a>` : ''}
        </header>
        <div class="prose">${prose(ctx, blocks.filter(b => b !== target))}</div>
        <nav class="pagination" data-pagefind-ignore aria-label="${t('More in this topic')}">
          ${jump('Previous', topic.guides[position - 1])}${jump('Next', topic.guides[position + 1])}
        </nav>
      </article>
    </div>
    <aside class="rail" aria-label="${t('More guides')}">
      ${headings.length > 1 ? `<nav class="contents"><h2>${t('On this page')}</h2>
        ${headings.map(b => `<a href="#${b.id}">${t(b.text)}</a>`).join('')}</nav>` : ''}
      ${related.length ? `<nav class="related"><h2>${t('Related articles')}</h2>
        ${related.slice(0, 4).map(other => guideLink(ctx, other)).join('')}
        ${related.length > 4 ? `<a class="more" href="${section}">${t('View all')}${icon('ArrowRight', 14, 'direction')}</a>` : ''}
      </nav>` : ''}
      <div class="help-row"><h2>${t('Need more help?')}</h2>
        <a href="${help}">${t('Contact support')}${icon('ArrowUpRight', 15, 'direction')}</a>
      </div>
    </aside>
  </div>` }
}

export function notFound({ path, icon, t }) {
  const title = 'Page not found'
  const description = 'This article may have moved. Search the Help Center or browse all articles.'
  return { missing: true, title, description, route: '/404', body: `<article class="card not-found">
    ${icon('SearchX', 32)}<h1>${t(title)}</h1><p>${t(description)}</p>
    <button type="button" class="button primary" data-show="search">${icon('Search')}${t('Search')}</button>
    <a class="button secondary" href="${path('/help')}">${t('All articles')}</a>
  </article>` }
}
