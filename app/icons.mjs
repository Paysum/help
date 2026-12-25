// Lunicons used by Help. The diagonal chain is Paysum’s shared link glyph.
const shapes = {
  ArrowDown: `<path d="M12 4V20"/> <path d="M18 14L12 20L6 14"/>`,
  ArrowLeft: `<path d="M20 12H4"/> <path d="M10 18L4 12L10 6"/>`,
  ArrowLeftRight: `<path d="M4 8H20"/> <path d="M20 16H4"/> <path d="M16 4L20 8L16 12"/> <path d="M8 12L4 16L8 20"/>`,
  ArrowRight: `<path d="M4 12H20"/> <path d="M14 6L20 12L14 18"/>`,
  ArrowUp: `<path d="M12 20V4"/> <path d="M6 10L12 4L18 10"/>`,
  ArrowUpRight: `<path d="M6 18L18 6"/> <path d="M8 6H18V16"/>`,
  BookMarked: `<path d="M9 3H15A3 3 0 0 1 18 6V18.86A1 1 0 0 1 16.36 19.63L12.96 16.8A1.5 1.5 0 0 0 11.04 16.8L7.64 19.63A1 1 0 0 1 6 18.86V6A3 3 0 0 1 9 3Z"/>`,
  BookOpen: `<path d="M12 6C10.5 4.7 8.4 4 6 4H5A2 2 0 0 0 3 6V16A2 2 0 0 0 5 18H6C8.4 18 10.5 18.7 12 20"/> <path d="M12 6C13.5 4.7 15.6 4 18 4H19A2 2 0 0 1 21 6V16A2 2 0 0 1 19 18H18C15.6 18 13.5 18.7 12 20"/> <path d="M12 6V20"/>`,
  Check: `<path d="M4 12L9 17L20 6"/>`,
  ChevronDown: `<path d="M18 9L12 15L6 9"/>`,
  ChevronLeft: `<path d="M15 18L9 12L15 6"/>`,
  ChevronRight: `<path d="M9 6L15 12L9 18"/>`,
  CircleAlert: `<circle cx="12" cy="12" r="9"/> <path d="M12 7V13"/> <path d="M12 17h0"/>`,
  CircleHelp: `<circle cx="12" cy="12" r="9"/> <path d="M10 9.5a2.5 2.5 0 1 1 4.1 1.92C12.6 12.1 12 12.6 12 13"/> <path d="M12 17h0"/>`,
  CircleUserRound: `<circle cx="12" cy="12" r="9"/> <circle cx="12" cy="10" r="3"/> <path d="M6.34 19C7.8 17.7 9.8 17 12 17s4.2.7 5.66 2"/>`,
  Clock: `<circle cx="12" cy="12" r="9"/> <path d="M12 7V12L15 14"/>`,
  CornerDownLeft: `<path d="M19 4L19 13C19 14.66 17.66 16 16 16L5 16"/> <path d="M9 20L5 16L9 12"/>`,
  CreditCard: `<rect x="3" y="5" width="18" height="14" rx="3"/> <path d="M3 9H21"/> <path d="M7 15H10"/> <path d="M14 15H16"/>`,
  Expand: `<path d="M20 4L14 10"/> <path d="M4 20L10 14"/> <path d="M14 4H20V10"/> <path d="M10 20H4V14"/>`,
  ExternalLink: `<path d="M10 4H8a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-2"/> <path d="M20 4L11 13"/> <path d="M14 4H20V10"/>`,
  FileText: `<path d="M8 3H13.38A1.5 1.5 0 0 1 14.44 3.44L18.56 7.56A1.5 1.5 0 0 1 19 8.62V18A3 3 0 0 1 16 21H8A3 3 0 0 1 5 18V6A3 3 0 0 1 8 3Z"/> <path d="M14 3V6a2 2 0 0 0 2 2H19"/> <path d="M9 8H10"/> <path d="M9 12H15"/> <path d="M9 16H15"/>`,
  FolderOpen: `<path d="M3 19V7a3 3 0 0 1 3-3h3l2 2h5a3 3 0 0 1 3 3v2"/> <path d="M3.44 18.68L5.66 12.03A1.5 1.5 0 0 1 7.08 11H18.92A1.5 1.5 0 0 1 20.34 12.97L18.46 18.63A2 2 0 0 1 16.56 20H4.39A1 1 0 0 1 3.44 18.68Z"/>`,
  Globe: `<circle cx="12" cy="12" r="9"/> <path d="M12 3a4 9 0 0 1 0 18a4 9 0 0 1 0-18Z"/> <path d="M3 12H21"/>`,
  Headphones: `<path d="M3 17V12a9 9 0 0 1 18 0v5"/> <rect x="3" y="13" width="5" height="8" rx="2"/> <rect x="16" y="13" width="5" height="8" rx="2"/>`,
  Home: `<path d="M4 17V11A2 2 0 0 1 4.8 9.4L10.2 5.35A3 3 0 0 1 13.8 5.35L19.2 9.4A2 2 0 0 1 20 11V17A3 3 0 0 1 17 20H7A3 3 0 0 1 4 17Z"/> <path d="M12 13V16"/>`,
  Info: `<circle cx="12" cy="12" r="9"/> <path d="M12 7h0"/> <path d="M12 11V17"/>`,
  LayoutDashboard: `<rect x="3" y="3" width="7" height="10" rx="2"/> <rect x="3" y="17" width="7" height="4" rx="2"/> <rect x="14" y="3" width="7" height="4" rx="2"/> <rect x="14" y="11" width="7" height="10" rx="2"/>`,
  LayoutTemplate: `<rect x="3" y="3" width="18" height="18" rx="5"/> <path d="M12 3V21"/> <path d="M3 12H21"/>`,
  Library: `<path d="M4 4V20"/> <path d="M8 8V20"/> <path d="M12 6V20"/> <path d="M16 6L20 20"/>`,
  LifeBuoy: `<circle cx="12" cy="12" r="9"/> <circle cx="12" cy="12" r="4"/> <path d="M14.83 14.83L18.36 18.36"/> <path d="M9.17 14.83L5.64 18.36"/> <path d="M9.17 9.17L5.64 5.64"/> <path d="M14.83 9.17L18.36 5.64"/>`,
  Link: `<g fill="currentColor" stroke="none"> <path d="M9.6 7.1 14 2.7a5.2 5.2 0 0 1 7.35 7.35L17 14.4a5.2 5.2 0 0 1-8.5-1.74l1.04-1.04c.64-.64 1.36-.68 2.04-.26a2.25 2.25 0 0 0 3.32.96l4.37-4.37a2.25 2.25 0 0 0-3.18-3.18L13.2 7.66a6.55 6.55 0 0 0-3.6-.56Z"/> <path transform="rotate(180 12 12)" d="M9.6 7.1 14 2.7a5.2 5.2 0 0 1 7.35 7.35L17 14.4a5.2 5.2 0 0 1-8.5-1.74l1.04-1.04c.64-.64 1.36-.68 2.04-.26a2.25 2.25 0 0 0 3.32.96l4.37-4.37a2.25 2.25 0 0 0-3.18-3.18L13.2 7.66a6.55 6.55 0 0 0-3.6-.56Z"/> </g>`,
  List: `<path d="M4 6h0"/> <path d="M4 12h0"/> <path d="M4 18h0"/> <path d="M8 6H20"/> <path d="M8 12H20"/> <path d="M8 18H16"/>`,
  ListChecks: `<path d="M3 6L5 8L9 4"/> <path d="M3 12L5 14L9 10"/> <path d="M5 18h0"/> <path d="M12 6H21"/> <path d="M12 12H21"/> <path d="M12 18H21"/>`,
  LogIn: `<path d="M14 4h3a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-3"/> <path d="M4 12H14"/> <path d="M10 8L14 12L10 16"/>`,
  Mail: `<rect x="3" y="5" width="18" height="14" rx="3"/> <path d="M7 9L10.75 12A2 2 0 0 0 13.25 12L17 9"/>`,
  Menu: `<path d="M4 12H20"/> <path d="M4 6H20"/> <path d="M4 18H20"/>`,
  MessageCircle: `<path d="M7.76 17.78A8 8 0 1 0 4.94 14.76L4.16 18.02A1 1 0 0 0 5.67 19.1L7.76 17.78Z"/> <path d="M8 11h0"/> <path d="M12 11h0"/> <path d="M16 11h0"/>`,
  Monitor: `<rect x="3" y="3" width="18" height="14" rx="3"/> <path d="M12 17V21"/> <path d="M8 21H16"/> <path d="M3 13H21"/>`,
  Moon: `<path d="M18.88 14.38A8 8 0 1 1 9.62 5.12A7 7 0 0 0 18.88 14.38Z"/>`,
  Package: `<path d="M12.74 3.41L19.24 7.07A1.5 1.5 0 0 1 20 8.38V15.62A1.5 1.5 0 0 1 19.24 16.93L12.74 20.59A1.5 1.5 0 0 1 11.26 20.59L4.76 16.93A1.5 1.5 0 0 1 4 15.62V8.38A1.5 1.5 0 0 1 4.76 7.07L11.26 3.41A1.5 1.5 0 0 1 12.74 3.41Z"/> <path d="M8 5.25L16 9.75"/> <path d="M4 7.5L12 12L20 7.5"/> <path d="M12 12V21"/>`,
  PackageSearch: `<path d="M3 8V6a3 3 0 0 1 3-3h2"/> <path d="M16 3h2a3 3 0 0 1 3 3v2"/> <path d="M21 16v2a3 3 0 0 1-3 3h-2"/> <path d="M8 21H6a3 3 0 0 1-3-3v-2"/> <path d="M12.45 7.22L16.45 9.22A1 1 0 0 1 17 10.12V13.88A1 1 0 0 1 16.45 14.78L12.45 16.78A1 1 0 0 1 11.55 16.78L7.55 14.78A1 1 0 0 1 7 13.88V10.12A1 1 0 0 1 7.55 9.22L11.55 7.22A1 1 0 0 1 12.45 7.22Z"/> <path d="M7 9.5L12 12L17 9.5"/> <path d="M12 12V17"/>`,
  PanelLeft: `<rect x="3" y="4" width="18" height="16" rx="3"/> <path d="M9 4V20"/>`,
  PanelLeftClose: `<rect x="3" y="4" width="18" height="16" rx="3"/> <path d="M9 4V20"/> <path d="M16 9L13 12L16 15"/>`,
  PanelLeftOpen: `<rect x="3" y="4" width="18" height="16" rx="3"/> <path d="M9 4V20"/> <path d="M13 9L16 12L13 15"/>`,
  Plug: `<path d="M6 8h12v3a6 6 0 0 1-12 0Z"/> <path d="M12 17V21"/> <path d="M9 3V8"/> <path d="M15 3V8"/>`,
  RefreshCw: `<path d="M20.49 15A9 9 0 1 1 20.49 9"/> <path d="M14 9H20V3"/>`,
  Search: `<circle cx="11" cy="11" r="7"/> <path d="M8.1 10.22A3 3 0 0 1 10.22 8.1"/> <path d="M16 16L20 20"/>`,
  SearchX: `<circle cx="11" cy="11" r="7"/> <path d="M16 16L20 20"/> <path d="M9 9L13 13"/> <path d="M13 9L9 13"/>`,
  Settings: `<path d="M10.39 4.84L10.44 3.85A.9.9 0 0 1 11.34 3H12.66A.9.9 0 0 1 13.56 3.85L13.61 4.84A.9.9 0 0 0 14.17 5.62L14.98 5.96A.9.9 0 0 0 15.92 5.8L16.66 5.14A.9.9 0 0 1 17.9 5.17L18.83 6.1A.9.9 0 0 1 18.86 7.34L18.2 8.08A.9.9 0 0 0 18.04 9.02L18.38 9.83A.9.9 0 0 0 19.16 10.39L20.15 10.44A.9.9 0 0 1 21 11.34V12.66A.9.9 0 0 1 20.15 13.56L19.16 13.61A.9.9 0 0 0 18.38 14.17L18.04 14.98A.9.9 0 0 0 18.2 15.92L18.86 16.66A.9.9 0 0 1 18.83 17.9L17.9 18.83A.9.9 0 0 1 16.66 18.86L15.92 18.2A.9.9 0 0 0 14.98 18.04L14.17 18.38A.9.9 0 0 0 13.61 19.16L13.56 20.15A.9.9 0 0 1 12.66 21H11.34A.9.9 0 0 1 10.44 20.15L10.39 19.16A.9.9 0 0 0 9.83 18.38L9.02 18.04A.9.9 0 0 0 8.08 18.2L7.34 18.86A.9.9 0 0 1 6.1 18.83L5.17 17.9A.9.9 0 0 1 5.14 16.66L5.8 15.92A.9.9 0 0 0 5.96 14.98L5.62 14.17A.9.9 0 0 0 4.84 13.61L3.85 13.56A.9.9 0 0 1 3 12.66V11.34A.9.9 0 0 1 3.85 10.44L4.84 10.39A.9.9 0 0 0 5.62 9.83L5.96 9.02A.9.9 0 0 0 5.8 8.08L5.14 7.34A.9.9 0 0 1 5.17 6.1L6.1 5.17A.9.9 0 0 1 7.34 5.14L8.08 5.8A.9.9 0 0 0 9.02 5.96L9.83 5.62A.9.9 0 0 0 10.39 4.84Z"/> <circle cx="12" cy="12" r="3"/>`,
  ShieldCheck: `<path d="M10.9 3.4a3 3 0 0 1 2.2 0l5 1.9A3 3 0 0 1 20 8.1V11c0 4.8-3.2 8.4-7.3 9.8a2 2 0 0 1-1.4 0C7.2 19.4 4 15.8 4 11V8.1a3 3 0 0 1 1.9-2.8Z"/> <path d="M9 12L11 14L15 10"/>`,
  ShoppingBag: `<rect x="3" y="8" width="18" height="13" rx="3"/> <path d="M8 12V7a4 4 0 0 1 8 0v5"/>`,
  SquareMenu: `<rect x="3" y="3" width="18" height="18" rx="5"/> <path d="M9 8H15"/> <path d="M9 12H15"/> <path d="M9 16H15"/>`,
  Store: `<path d="M3 9L5 3H19L21 9A-3.0 2 0 0 1 15.0 9A-3.0 2 0 0 1 9.0 9A-3.0 2 0 0 1 3.0 9Z"/> <path d="M5 11V19a2 2 0 0 0 2 2H17a2 2 0 0 0 2-2V11"/> <path d="M10 21v-3.5a2 2 0 0 1 4 0v3.5"/>`,
  Sun: `<circle cx="12" cy="12" r="3"/> <path d="M19 12H21"/> <path d="M16.91 16.91L18.36 18.36"/> <path d="M12 19V21"/> <path d="M7.09 16.91L5.64 18.36"/> <path d="M5 12H3"/> <path d="M7.09 7.09L5.64 5.64"/> <path d="M12 5V3"/> <path d="M16.91 7.09L18.36 5.64"/>`,
  UserRound: `<circle cx="12" cy="7" r="4"/> <path d="M4 21v-1a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v1"/>`,
  Users: `<circle cx="9" cy="7" r="4"/> <path d="M3 21v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1"/> <path d="M16 3A4 4 0 0 1 16 11"/> <path d="M18 15a3 3 0 0 1 3 3v3"/>`,
  Workflow: `<rect x="3" y="3" width="6" height="6" rx="2"/> <rect x="15" y="3" width="6" height="6" rx="2"/> <rect x="15" y="15" width="6" height="6" rx="2"/> <path d="M9 6H15"/> <path d="M6 9v6a3 3 0 0 0 3 3h6"/>`,
  X: `<path d="M6 6L18 18"/> <path d="M18 6L6 18"/>`,
  ZoomIn: `<circle cx="11" cy="11" r="7"/> <path d="M16 16L20 20"/> <path d="M11 8V14"/> <path d="M8 11H14"/>`,
  ZoomOut: `<circle cx="11" cy="11" r="7"/> <path d="M16 16L20 20"/> <path d="M8 11H14"/>`,
}

export const topicIcons = {
  'for-buyers': 'PackageSearch', 'set-up-your-store': 'Store', 'sell-and-get-paid': 'CreditCard',
  'connect-your-tools': 'Plug', storefront: 'LayoutTemplate', 'orders-and-inventory': 'Package',
  'customers-and-marketing': 'Users', 'integrations-and-automation': 'Workflow',
  'account-and-activity': 'UserRound', troubleshooting: 'LifeBuoy',
}

export function sprite() {
  const symbols = Object.entries(shapes).map(([name, body]) =>
    `<symbol id="${name}" viewBox="0 0 24 24">${body}</symbol>`)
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
