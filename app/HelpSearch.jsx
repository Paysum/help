'use client'

import { Search, ArrowRight } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

export default function HelpSearch() {
  const [query, setQuery] = useState('')
  const [matches, setMatches] = useState([])
  const [status, setStatus] = useState('')
  const [active, setActive] = useState(0)
  const input = useRef(null)
  const listId = useId()
  const term = query.trim()
  useEffect(() => {
    if (!term) return
    let cancelled = false
    const timer = setTimeout(async () => {
      try {
        const index = await import(/* webpackIgnore: true */ '/_pagefind/pagefind.js')
        if (cancelled) return
        const { results } = await index.search(term)
        if (cancelled) return
        const pages = await Promise.all(results.slice(0, 10).map(result => result.data()))
        if (cancelled) return
        const hits = pages.filter(page => page.url.startsWith('/help/'))
          .slice(0, 8).map(page => ({
            url: page.url.replace(/\.html$/, ''),
            title: (page.meta?.title || page.url).replace(/ \| Paysum Help$/, ''),
          }))
        setActive(0)
        setMatches(hits)
        setStatus(hits.length ? '' : 'No articles found. Try a product name or a shorter phrase.')
      } catch {
        if (!cancelled) setStatus('Search is unavailable. Browse the topics below.')
      }
    }, 140)
    return () => { cancelled = true; clearTimeout(timer) }
  }, [term])

  return <div className="help-home-search" role="search" data-pagefind-ignore onKeyDown={event => {
    if (event.nativeEvent.isComposing) return
    if (event.key === 'Escape') {
      event.preventDefault()
      setQuery('')
      setActive(0)
      setMatches([])
      input.current.focus()
      return
    }
    if (event.target !== input.current) return
    if (matches.length && ['ArrowDown','ArrowUp'].includes(event.key)) {
      event.preventDefault()
      const next = (active + (event.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length
      setActive(next)
      document.getElementById(listId + '-' + next)?.scrollIntoView({ block: 'nearest' })
    }
    if (event.key === 'Enter' && matches[active] && term) {
      event.preventDefault()
      window.location.assign(matches[active].url)
    }
  }}>
    <Search size={19} aria-hidden="true" />
    <input type="search" ref={input} placeholder="Search guides or paste an error…" aria-label="Search Help articles"
      aria-controls={term ? listId : undefined}
      aria-describedby={term ? listId + '-status' : undefined}
      value={query} onChange={event => {
        if (term !== event.target.value.trim()) { setActive(0); setMatches([]); setStatus('Searching…') }
        setQuery(event.target.value)
      }} />
    <div role="status" id={listId + '-status'} className={term && status ? 'help-hits' : 'help-announcement'}>
      {term && (status || `${matches.length} results. ${matches[active]?.title}. Use the arrow keys to select and Enter to open.`)}
    </div>
    {term && <div id={listId} className={matches.length ? 'help-hits' : undefined}>
      {matches.map(({ url, title }, i) => <a key={url} id={listId + '-' + i} href={url} data-current={i === active}
        onFocus={() => setActive(i)} onMouseEnter={() => setActive(i)}>
        {title}<ArrowRight size={16} aria-hidden="true" />
      </a>)}
    </div>}
  </div>
}
