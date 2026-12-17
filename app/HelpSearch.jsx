'use client'

import { useEffect, useRef, useState } from 'react'

export default function HelpSearch() {
  const [query, setQuery] = useState('')
  const [matches, setMatches] = useState([])
  const [status, setStatus] = useState('')
  const input = useRef(null)
  const term = query.trim()
  useEffect(() => {
    if (!term) return
    let cancelled = false
    const timer = setTimeout(async () => {
      try {
        const index = await import(/* webpackIgnore: true */ '/_pagefind/pagefind.js')
        const { results } = await index.search(term)
        const pages = await Promise.all(results.slice(0, 10).map(result => result.data()))
        if (cancelled) return
        const hits = pages.filter(page => page.url.startsWith('/help/')).slice(0, 6)
          .map(page => ({ ...page, url: page.url.replace(/\.html$/, '') }))
        setMatches(hits)
        setStatus(hits.length ? '' : 'No articles found. Try a product name or a shorter phrase.')
      } catch {
        if (!cancelled) setStatus('Search is unavailable. Browse the topics below.')
      }
    }, 140)
    return () => { cancelled = true; clearTimeout(timer) }
  }, [term])

  return <div className="help-home-search" role="search" data-pagefind-ignore onKeyDown={event => {
    if (event.key === 'Escape') { setQuery(''); input.current.focus() }
    if (event.key === 'Enter' && event.target === input.current && matches.length && term) {
      window.location.assign(matches[0].url)
    }
  }}>
    <input type="search" ref={input} placeholder="Search orders, payments, stores…" aria-label="Search Help articles"
      value={query} onChange={event => {
        if (term !== event.target.value.trim()) { setMatches([]); setStatus('Searching…') }
        setQuery(event.target.value)
      }} />
    {term && <div className="help-hits" aria-live="polite">
      {status || matches.map(({ url, meta }) => <a key={url} href={url}>{meta.title.replace(/ \| Paysum Help$/, '')}</a>)}
    </div>}
  </div>
}
