import { readFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { labels } from './labels.mjs'

const source = path => readFileSync(path, 'utf8')
export const hash = data => createHash('sha256').update(data).digest('hex').slice(0, 12)
export const locales = JSON.parse(source('locales/languages.json'))
export const slugify = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const home = metadata(source('index.mdx'))
export const directory = {
  title: 'All articles',
  description: 'Browse all Paysum guides for buyers and sellers.',
}

function metadata(text) {
  const title = text.match(/^title: (".*")$/m)
  const description = text.match(/^description: (".*")$/m)
  if (!title || !description) throw new Error('Article needs a title and description')
  return { title: JSON.parse(title[1]), description: JSON.parse(description[1]) }
}

const media = new Map()
export function assetUrl(path) {
  if (!media.has(path)) media.set(path, path + '?v=' + hash(readFileSync('.' + path)))
  return media.get(path)
}

function image(frame) {
  const images = [...frame.matchAll(/<img [^>]+>/g)].map(([tag]) =>
    Object.fromEntries([...tag.matchAll(/(\w+)="([^"]+)"/g)].map(([, k, v]) => [k, v])))
  const [light, dark] = images
  if (images.length !== 2 || !/^\/images\/[\w/-]+\.webp$/.test(light.src) ||
    dark.src !== light.src.replace('.webp', '.dark.webp') || !light.alt ||
    !/^\d+$/.test(light.width) || !/^\d+$/.test(light.height)) {
    throw new Error('Check light and dark screenshots for ' + light?.src)
  }
  return { kind: 'image', caption: frame.match(/caption="([^"]+)"/u)?.[1], src: assetUrl(light.src), dark: assetUrl(dark.src), text: light.alt,
    width: light.width, height: light.height }
}

// The guide format is intentionally narrow. Keep destinations and screenshot paths
// out of translator input, and fail the build for unrecognized components.
function article(slug) {
  const text = source('help/' + slug + '.mdx')
  const meta = metadata(text)
  const blocks = []
  const content = text.replace(/^---\n[\s\S]*?\n---\n/, '')
  let inNote = false
  for (const [part] of content.matchAll(/ *<Frame[^>]*>[\s\S]*?<\/Frame>|[^\n]+/g)) {
    const line = part.trim()
    if (!line) continue
    if (line === '<Note>') { inNote = true; continue }
    if (line === '</Note>') { inNote = false; continue }
    if (line.startsWith('<Frame')) {
      const screenshot = image(line)
      if (part.startsWith('   ') && blocks.at(-1)?.kind === 'step') blocks.at(-1).image = screenshot
      else blocks.push(screenshot)
      continue
    }
    if (line.startsWith('## ')) {
      blocks.push({ kind: 'heading', id: slugify(line.slice(3)), text: line.slice(3) })
      continue
    }
    if (/^(?:<|#|--|- |\* |\||> )/.test(line)) throw new Error('Unsupported markup in ' + slug + ': ' + line)
    const step = line.match(/^(\d+)\. /)
    const links = []
    const body = line.slice(step?.[0].length ?? 0).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
      if (!/^(?:https:\/\/|\/help(?:\/|$))/.test(href)) throw new Error('Invalid link in ' + slug)
      links.push(href)
      return '[' + label + ']'
    })
    const action = !step && /^\[[^\]]+\]$/.test(body)
    blocks.push({
      kind: step ? 'step' : inNote ? 'note' : action ? 'action' : 'paragraph',
      text: action ? body.slice(1, -1) : body,
      number: step ? Number(step[1]) : null, links,
    })
  }
  if (!blocks.length || inNote) throw new Error('Invalid content in ' + slug)
  return { ...meta, slug, label: labels[slug] || meta.title, blocks }
}

export const articles = new Map()
function group({ group: title, pages }, parent) {
  const topic = { title, id: slugify(title), parent, guides: [], groups: [] }
  for (const page of pages) {
    if (typeof page !== 'string') topic.groups.push(group(page, topic))
    else {
      const slug = page.replace(/^help\//, '')
      if (articles.has(slug) || !/^[a-z0-9-]+$/.test(slug)) throw new Error('Invalid or duplicate guide ' + page)
      const guide = { ...article(slug), topic }
      topic.guides.push(guide)
      articles.set(slug, guide)
    }
  }
  return topic
}
export const topics = JSON.parse(source('docs.json')).navigation.groups
  .filter(item => !item.pages.includes('index')).map(item => group(item, null))
export const sections = topics.flatMap(topic => [topic, ...topic.groups])
for (const name of readdirSync('help').filter(name => name.endsWith('.mdx'))) {
  if (!articles.has(name.slice(0, -4))) throw new Error('Unlisted guide ' + name)
}
