'use client'

import { useEffect, useRef, useState } from 'react'

const labels = {
  operational: 'All systems normal',
  degraded: 'Degraded performance',
  downtime: 'Service disruption',
}

function health(feed) {
  const states = (feed.included ?? [])
    .filter(item => item.type === 'status_page_resource')
    .map(item => item.attributes?.status)
  states.push(feed.data?.attributes?.aggregate_state)
  if (states.includes('downtime')) return 'downtime'
  if (states.includes('degraded')) return 'degraded'
  return feed.data?.attributes?.aggregate_state === 'operational' ? 'operational' : null
}

export default function FooterStatus() {
  const link = useRef(null)
  const [state, setState] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const timer = setTimeout(() => controller.abort(), 5000)
      try {
        const response = await fetch('https://status.paysum.io/index.json', {
          headers: { Accept: 'application/json' },
          credentials: 'omit',
          signal: controller.signal,
        })
        if (response.ok) setState(health(await response.json()))
      } catch {
        // Keep the status page accessible when the feed is unavailable.
      } finally {
        clearTimeout(timer)
      }
    }, { rootMargin: '200px' })
    observer.observe(link.current)
    return () => {
      observer.disconnect()
      controller.abort()
    }
  }, [])

  return <a ref={link} className="end-status" data-state={state} href="https://status.paysum.io"
    target="_blank" rel="noopener noreferrer">{labels[state] ?? 'System status'}</a>
}
