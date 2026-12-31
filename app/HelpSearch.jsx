'use client'

import { Search, ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function HelpSearch() {
  const [query, setQuery] = useState('')
  const [matches, setMatches] = useState([])
  const [status, setStatus] = useState('')
  const [active, setActive] = useState(0)
  const input = useRef(null)
  const list = useRef(null)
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
        // A missing Pagefind fragment should not hide the other articles.
        const pages = await Promise.all(results.slice(0, 10).map(async result => {
          try { return await result.data() } catch { return null }
        }))
        if (cancelled) return
        const hits = []
        for (const page of pages) {
          if (typeof page?.url !== 'string' || !page.url.startsWith('/help/')) continue
          const url = page.url.replace(/\.html$/, '')
          if (hits.some(hit => hit.url === url)) continue
          const title = typeof page.meta?.title === 'string' ? page.meta.title.replace(/ \| Paysum Help$/, '') : ''
          hits.push({ url, title: title || url })
          if (hits.length === 6) break
        }
        if (!hits.length && pages.some(page => typeof page?.url !== 'string')) throw new Error('Article data unavailable')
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
    if (event.defaultPrevented || event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229 ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key === 'Escape' && term) {
      event.preventDefault()
      setQuery('')
      setStatus('')
      setMatches([])
      setActive(0)
      input.current?.focus()
      return
    }
    if (!term || !matches.length) return
    if (['ArrowDown','ArrowUp'].includes(event.key)) {
      event.preventDefault()
      const next = (active + (event.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length
      setActive(next)
      if (event.target !== input.current) list.current?.children[next]?.focus()
      else {
        const row = list.current?.children[next]
        try { row?.scrollIntoView?.({ block: 'nearest' }) }
        catch { row?.scrollIntoView?.(false) }
      }
    }
    if (event.key === 'Enter' && !event.repeat && event.target === input.current && matches[active]) {
      event.preventDefault()
      window.location.assign(matches[active].url)
    }
  }}>
    <Search size={19} aria-hidden="true" />
    <input type="search" ref={input} placeholder="Search orders, payments, stores…" aria-label="Search Help articles"
      value={query} onChange={event => {
        if (term !== event.target.value.trim()) { setActive(0); setMatches([]); setStatus('Searching…') }
        setQuery(event.target.value)
      }} />
    <span role="status" className="help-search-status">
      {term && (status || (matches[active] && `${active + 1} of ${matches.length}. ${matches[active].title}`))}
    </span>
    {term && <div ref={list} className="help-hits">
      {status || matches.map(({ url, title }, i) => <a key={url} href={url} data-current={i === active}
        onFocus={() => setActive(i)} onPointerMove={event => {
          if (event.pointerType === 'mouse' && document.activeElement === input.current && active !== i) setActive(i)
        }}>
        {title}<ArrowRight size={16} aria-hidden="true" />
      </a>)}
    </div>}
  </div>
}
