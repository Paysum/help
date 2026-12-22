'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Layout } from 'nextra-theme-docs'
import { useFSRoute } from 'nextra/hooks'

// The published URLs are flat. Open the current topic without
// moving existing links or putting the entire catalog in one menu.
function withActiveTopic(items, path) {
  const data = {}
  const pages = items.map(item => {
    if (item.route === '/') data[item.name] = { theme: { breadcrumb: false, pagination: false, sidebar: false, toc: false } }
    if (!item.children) {
      if (item.route !== '/') data[item.name] = { theme: { breadcrumb: false } }
      return item
    }
    const children = withActiveTopic(item.children, path)
    const active = children.some(child => child.route === path || child.active)
    data[item.name] = { theme: { collapsed: !active } }
    return { ...item, active, children }
  })
  return Object.keys(data).length ? [{ data }, ...pages] : pages
}

export default function GuideLayout({ pages, ...props }) {
  const pathname = usePathname()
  const path = useFSRoute()
  useEffect(() => {
    window.dispatchEvent(new Event('paysum:language-route'))
  }, [pathname])
  return <Layout {...props} pageMap={withActiveTopic(pages, path)} />
}
