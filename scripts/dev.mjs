import './build.mjs'
import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { resolve, extname, sep } from 'node:path'
import { locales } from '../app/content.mjs'

const contentTypes = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.png': 'image/png', '.xml': 'application/xml',
  '.json': 'application/json', '.txt': 'text/plain; charset=utf-8',
}
const out = resolve('out')
const port = Number(process.env.PORT ?? 4100)
const origin = 'http://127.0.0.1:' + port
const languages = new Set(Object.keys(locales).map(code => code.toLowerCase()))
createServer((req, res) => {
  if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end()
  let path
  try {
    path = decodeURIComponent(new URL(req.url, origin).pathname)
    if (path.includes('\0')) throw new Error()
  } catch { return res.writeHead(400).end() }
  const rel = path.slice(1).replace(/\/+$/, '')
  const name = resolve(out, rel)
  if (name !== out && !name.startsWith(out + sep)) return res.writeHead(400).end()
  let file = [resolve(name, 'index.html'), name + '.html', name].find(item =>
    item.startsWith(out + sep) && statSync(item, { throwIfNoEntry: false })?.isFile())
  if (!file) {
    const code = rel.split('/')[0]
    file = resolve(out, languages.has(code) && code !== 'en' ? code : '', '404.html')
    res.statusCode = 404
  }
  res.setHeader('content-type', contentTypes[extname(file)] ?? 'application/octet-stream')
  res.setHeader('cache-control', 'no-store')
  if (req.method === 'HEAD') return res.end()
  createReadStream(file).on('error', () => res.destroy()).pipe(res)
}).listen(port, '127.0.0.1', () => console.log('Help preview at ' + origin))
