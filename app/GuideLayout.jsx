'use client'

import { usePathname } from 'next/navigation'
import { Layout } from 'nextra-theme-docs'

// The published URLs are flat. Expand the current article's topic without
// moving existing links or putting the entire catalog in one menu.
function withActiveTopic(items, path) {
  const data = {}
  const pages = items.map(item => {
    if (item.route === '/') data[item.name] = { theme: { breadcrumb: false, pagination: false } }
    if (!item.children) return item
    const children = withActiveTopic(item.children, path)
    const active = children.some(child => child.route === path || child.active)
    data[item.name] = { theme: { collapsed: !active && !(path === '/' && item.initial) } }
    return { ...item, active, children }
  })
  return Object.keys(data).length ? [{ data }, ...pages] : pages
}

export default function GuideLayout({ pages, ...props }) {
  const path = usePathname()
  return <Layout {...props} pageMap={withActiveTopic(pages, path)} />
}
