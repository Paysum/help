import config from '../docs.json'

const labels = {
  overview: 'Dashboard', analytics: 'Analytics', shipping: 'Shipping', categories: 'Categories',
  bundles: 'Bundles', groups: 'Product groups', giftcards: 'Gift cards', addons: 'Add-ons',
  warranties: 'Warranties', 'stock-alerts': 'Stock alerts', 'reseller-marketplace': 'Reseller marketplace',
  suppliers: 'Suppliers', builder: 'Code editor', 'visual-builder': 'Visual editor',
  'custom-pages': 'Custom pages', blog: 'Blog posts', seo: 'Search visibility', settings: 'Store details',
  checkout: 'Checkout design', legal: 'Policies', customers: 'Customers', 'support-tickets': 'Support tickets',
  reviews: 'Reviews', 'feedback-management': 'Feedback', 'product-reports': 'Product reports',
  resellers: 'Resellers', 'referral-codes': 'Referral codes', 'store-popups': 'Popups',
  'email-editor': 'Order emails', email: 'Email campaigns', 'email-audience': 'Audience',
  'email-recovery': 'Cart recovery', 'email-settings': 'Sender settings', 'discord-bots': 'Discord bots',
  automations: 'Automations', 'automations-runs': 'Run history', 'automations-templates': 'Templates',
  'payment-plugins': 'Worker add-ons', 'oauth-apps': 'OAuth apps', notifications: 'Inbox',
  'fraud-shield': 'Fraud Shield', 'audit-logs': 'Audit logs', account: 'Account access', premium: 'Premium',
  'find-my-order': 'Find a purchase', 'request-refund': 'Request a refund',
  'create-store': 'Create a store', 'add-product': 'Add a product', 'sell-file': 'Sell a file',
  import: 'Import a store', 'komerza-stock': 'Komerza stock', 'shopify-sync': 'Shopify sync',
  'change-look': 'Themes and design', 'custom-domain': 'Custom domains', 'announcement-bar': 'Announcement bar',
  'status-page': 'Status page', team: 'Team access', 'turn-on-payments': 'Payment methods',
  'manual-payments': 'Manual payments', 'crypto-coins': 'Crypto payments', withdraw: 'Withdraw funds',
  'buyer-missing-order': 'Missing orders', refund: 'Refund a buyer', coupon: 'Coupons',
  'sale-alerts': 'Sale alerts', 'discord-roles': 'Discord roles', 'api-key': 'API keys',
  'sell-on-website': 'Checkout embeds', orders: 'Pending orders', 'iphone-app': 'Phone notifications',
  'webhook-logs': 'Webhook logs', webhooks: 'Webhooks', 'external-services': 'Storefront apps',
}

export function articleTopic(path, groups = config.navigation.groups) {
  for (const { group, pages } of groups) {
    if (pages.includes(path)) return { title: group, id: group.toLowerCase().replace(/[^a-z]+/g, '-') }
    const match = articleTopic(path, pages.filter(page => typeof page === 'object'))
    if (match) return match
  }
}

export function navigation(pageMap) {
  const home = pageMap.find(item => item.route === '/')
  const help = pageMap.find(item => item.name === 'help')
  const articles = new Map(help.children.filter(item => item.route).map(item => [item.route, item]))
  const index = articles.get('/help') ?? help
  const pages = [home, { name: 'articles', route: '/help', title: 'All articles', frontMatter: index.frontMatter }]
  const used = new Set(['/help'])
  function topic({ group, pages }, prefix, initial = false) {
    const name = group.toLowerCase().replace(/[^a-z]+/g, '-')
    const route = prefix + '/' + name
    const children = pages.map(entry => {
      if (typeof entry !== 'string') return topic(entry, route)
      const article = articles.get('/' + entry)
      if (!article) throw Error('Missing Help article ' + entry)
      used.add(article.route)
      return { ...article, title: labels[article.name] ?? article.title }
    })
    return { name, title: group, route, children, initial }
  }
  for (const group of config.navigation.groups) {
    if (group.pages.includes('index')) continue
    pages.push(topic(group, '/topics', ['For buyers', 'Set up your store'].includes(group.group)))
  }
  for (const route of articles.keys()) if (!used.has(route)) throw Error('Unlisted Help article ' + route)
  return pages
}
