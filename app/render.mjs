import { readFileSync } from 'node:fs'
import { locales, articles } from './content.mjs'
import { messages } from './messages.mjs'

export const escape = value => String(value).replace(/[&<>"']/g, ch =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch])

export const prefix = code => code === 'en' ? '' : '/' + code.toLowerCase()
export const address = 'https://help.paysum.io'
const number = code => new Intl.NumberFormat(code)
const clean = text => text.replace(/[\[\]`*]/g, '')

export function context(code, assets) {
  if (!Object.hasOwn(locales, code)) throw new Error('Unsupported language ' + code)
  const values = code === 'en' ? {} : JSON.parse(readFileSync('locales/' + code + '.json', 'utf8'))
  for (const key of messages) {
    if (!key || (code !== 'en' && (!Object.hasOwn(values, key) || !values[key]?.trim())))
      throw new Error('Missing ' + code + ' translation for ' + key)
  }
  for (const key of Object.keys(values))
    if (!messages.has(key)) throw new Error('Obsolete ' + code + ' translation for ' + key)
  const get = source => {
    if (!messages.has(source)) throw new Error('Unlisted text: ' + source)
    return code === 'en' ? source : values[source]
  }
  const t = source => escape(get(source))
  const path = route => prefix(code) + route
  const articlePath = guide => path('/help/' + guide.slug)
  function url(href) {
    if (/^\/(?!\/)/.test(href)) return escape(path(href))
    const link = new URL(href)
    if (link.protocol !== 'https:') throw new Error('Invalid protocol for link ' + href)
    if (link.hostname === 'paysum.io' && link.pathname.startsWith('/dashboard/')) {
      link.hostname = 'dashboard.paysum.io'
      link.pathname = link.pathname.slice('/dashboard'.length)
    }
    if (['paysum.io', 'dashboard.paysum.io', 'docs.paysum.io', 'help.paysum.io'].includes(link.hostname))
      link.pathname = path(link.pathname)
    const lookup = link.hostname === 'checkout.paysum.io' && link.pathname === '/'
    if ((link.hostname === 'customers.paysum.io' || lookup) && code !== 'en' && !link.searchParams.has('lang'))
      link.searchParams.set('lang', code.toLowerCase())
    return escape(link.href)
  }
  function icon(name, size = 16, extra = '') {
    return `<svg aria-hidden="true" width="${size}" height="${size}" class="icon ${extra}" fill="none"
      stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><use href="${assets.icons}#${name}"/></svg>`
  }
  function inline(block) {
    let count = 0
    const text = get(block.text)
    const formatted = escape(text)
      .replace(/`([^`]+)`/g, '<code dir="ltr" translate="no">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\[([^\[\]]+)\]/g, (_, label) => {
        if (!block.links[count]) throw new Error('Unexpected link in ' + text)
        return `<a href="${url(block.links[count++])}">${label}</a>`
      })
    if (count !== block.links.length || formatted.includes('**') ||
        String(text.match(/`[^`]+`/g)) !== String(block.text.match(/`[^`]+`/g)))
      throw new Error('Check formatting for ' + code + ' in ' + text)
    return formatted
  }
  const fmt = number(code)
  function index() {
    return [...articles.values()].map(item => [
      articlePath(item), get(item.title), get(item.topic.title), get(item.description),
      [get(item.label), ...item.blocks.filter(block => block.kind !== 'image').map(block => clean(get(block.text)))].join(' '),
    ])
  }
  return { code, t, get, url, path, articlePath, icon, inline, index, num: n => fmt.format(n), assets }
}
