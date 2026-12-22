import { articles, home, directory, sections } from './content.mjs'
import { groups } from './footer.mjs'

const ui = [
  'Help Center', 'Skip to content', 'Home', 'All articles', 'Topics', 'Resources',
  'Search', 'Search Help…', 'Search articles', 'Search articles, topics and questions…',
  'Menu', 'Open menu', 'Close menu', 'Collapse sidebar', 'Expand sidebar', 'Close',
  'Dashboard', 'Documentation', 'Contact support', 'Language', 'Change theme',
  'Light', 'Dark', 'System', 'System status', 'All systems normal', 'Degraded performance',
  'Service disruption', 'Back to top', 'How can we help?', 'Find an order or get help running your store.',
  'Find my order', 'Track a payment or find a download.', 'Create a store', 'Set up your first product and start selling.',
  'Accept payments', 'Choose how customers can pay.', 'Account access', 'Get back into your account.',
  'Browse topics', 'Popular guides', 'View all', 'For sellers', 'More guides', 'On this page',
  'Copy link', 'Link copied', 'Copy this link', 'Previous', 'Next', 'Related articles', 'Steps', 'Note',
  'Enlarge screenshot', 'Screenshot viewer', 'Zoom in', 'Fit to window', 'Open in dashboard',
  'No articles found', 'Try another search or browse all articles.', 'Search is unavailable.', 'Try again',
  'Search results', 'Searching…', 'Show more results', 'Clear search', 'Navigate', 'Open', 'Filter articles',
  'Page not found', 'This article may have moved. Search the Help Center or browse all articles.',
  'Hosted storefronts for license keys, digital downloads and Discord roles.',
  'Back to Help Center', 'Need more help?', 'Help topics', 'Choose a language',
  'Get started', 'Troubleshoot a problem', 'Browse all articles', 'More in this topic',
  'Find a purchase', 'Request a refund', 'Add a product', 'Connect a custom domain',
  'Manage payment methods', 'Set up Discord roles', 'Sell a file', 'Check an order',
]

export const messages = new Set([
  ...ui, ...Object.entries(groups).flatMap(([name, links]) => [name, ...Object.keys(links)]),
  ...sections.map(topic => topic.title), home.title, home.description, directory.title, directory.description,
])
for (const item of articles.values()) {
  messages.add(item.title).add(item.label).add(item.description)
  for (const block of item.blocks) {
    messages.add(block.text)
    if (block.caption) messages.add(block.caption)
    if (block.image) messages.add(block.image.text)
  }
}
