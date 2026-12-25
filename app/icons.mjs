import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import * as icons from 'lucide-react'

const names = [
  'ArrowLeft', 'ArrowRight', 'ArrowUpRight', 'ArrowUp', 'ArrowDown', 'Link', 'List', 'SquareMenu', 'Home',
  'Library', 'BookOpen', 'LifeBuoy', 'Search', 'PanelLeft', 'PanelLeftClose', 'PanelLeftOpen', 'ChevronRight',
  'ChevronDown', 'ChevronLeft', 'PackageSearch', 'ArrowLeftRight', 'LogIn', 'Globe', 'Sun', 'Moon', 'Monitor',
  'Headphones', 'Check', 'Store', 'Package', 'CircleHelp', 'FileText', 'ShoppingBag', 'CreditCard', 'Menu', 'X',
  'MessageCircle', 'Plug', 'Users', 'LayoutTemplate', 'Workflow', 'UserRound', 'ListChecks', 'CircleAlert',
  'Info', 'LifeBuoy', 'Expand', 'ZoomIn', 'ZoomOut', 'FolderOpen', 'CornerDownLeft', 'SearchX', 'CircleUserRound',
  'ShieldCheck', 'LayoutDashboard', 'BookMarked', 'ExternalLink', 'Clock', 'Settings', 'Mail', 'RefreshCw',
]
export const topicIcons = {
  'for-buyers': 'PackageSearch', 'set-up-your-store': 'Store', 'sell-and-get-paid': 'CreditCard',
  'connect-your-tools': 'Plug', storefront: 'LayoutTemplate', 'orders-and-inventory': 'Package',
  'customers-and-marketing': 'Users', 'integrations-and-automation': 'Workflow',
  'account-and-activity': 'UserRound', troubleshooting: 'LifeBuoy',
}

export function sprite() {
  const symbols = [...new Set(names)].map(name => {
    const svg = renderToStaticMarkup(createElement(name === 'Link' ? icons.LinkInterlocked : icons[name]))
    return `<symbol id="${name}" viewBox="0 0 24 24">${svg.slice(svg.indexOf('>') + 1, -6)}</symbol>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join('')}</svg>`
}

export function illustration(name) {
  const drawings = {
    order: `<path class="wash" d="M12 19 32 9l21 10v24L32 54 12 43z"/>
      <path d="m12 19 20 10 21-10M32 29v15M22 14l21 10v6l-4 2"/>
      <circle class="paper" cx="47" cy="43" r="13"/>
      <path class="accent" d="m41.5 43 4 4 7-8"/>`,
    store: `<path class="wash" d="M12 25v26h41V25"/>
      <path class="paper" d="M8 24 14 11h37l6 13v2a6.1 6.1 0 0 1-12.25 0 6.1 6.1 0 0 1-12.25 0 6.1 6.1 0 0 1-12.25 0A6.1 6.1 0 0 1 8 26z"/>
      <path d="M20.25 26 23 11m9.5 15V11m12.25 15L42 11M20 51V38h11v13"/>
      <path class="accent" d="M39 38h7v6h-7z"/>`,
    payments: `<g transform="rotate(-12 29 28)"><rect class="wash" x="7" y="12" width="43" height="29" rx="4"/><path d="M8 20h41"/></g>
      <rect class="paper" x="14" y="22" width="43" height="30" rx="4"/>
      <path d="M21 45h11m4 0h4"/><rect class="accent" x="21" y="30" width="8" height="6" rx="1.5"/>`,
    account: `<rect class="wash" x="8" y="11" width="44" height="40" rx="7"/>
      <circle class="paper" cx="29" cy="26.5" r="7"/>
      <path d="M17 43c1-5 5-9 12-9 4.5 0 8 2 10 5"/>
      <path class="paper" d="m47 32 11 4v7q0 8-11 13-11-5-11-13v-7z"/>
      <path class="accent" d="m43 43 3 3 5-6"/>`,
  }
  return `<svg viewBox="0 0 64 64" class="illustration" fill="none" stroke="currentColor"
    stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[name]}</svg>`
}
