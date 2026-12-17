import HelpSearch from './app/HelpSearch'
import { Callout } from 'nextra/components'
import { useMDXComponents as getThemeComponents } from 'nextra-theme-docs'

const themeComponents = getThemeComponents()

function Frame({ caption, children }) {
  return <figure className="tutorial-frame">{children}{caption && <figcaption>{caption}</figcaption>}</figure>
}

function Note({ children }) {
  return <Callout type="info">{children}</Callout>
}

function Card({ title, href, icon, children }) {
  return <a className="tutorial-card" href={href}><strong>{icon && <img src={icon} width="20" height="20" alt="" />}{title}</strong><span>{children}</span></a>
}

export function useMDXComponents(components) {
  return {
    ...themeComponents,
    Frame,
    Note,
    Card,
    CardGroup: ({ children }) => <div className="help-card-grid">{children}</div>,
    HelpTopics,
    SupportLinks: () => <div className="help-contact"><a href="https://feedback.paysum.io/?support=1">Message support ↗</a><a href="https://status.paysum.io/">Service status ↗</a></div>,
    HelpSearch,
    ...components,
  }
}

const topics = [
  ['Box', 'Your purchase', [
    ['Find an order or download', 'find-my-order'],
    ['Check a pending payment', 'order-not-completed'],
    ['Request a refund', 'request-refund'],
  ]],
  ['Shop2', 'Store setup', [
    ['Create your store', 'create-store'],
    ['Import an existing catalog', 'import'],
    ['Connect a custom domain', 'custom-domain'],
  ]],
  ['Layers', 'Products and delivery', [
    ['Add products and keys', 'add-product'],
    ['Sell a downloadable file', 'sell-file'],
    ['Deliver Discord roles', 'discord-roles'],
  ]],
  ['Card', 'Payments', [
    ['Connect a payment method', 'turn-on-payments'],
    ['Review pending orders', 'orders'],
    ['Withdraw from your wallet', 'withdraw'],
  ]],
  ['Plug', 'Apps and automation', [
    ['Set up Shopify sync', 'shopify-sync'],
    ['Configure webhooks', 'webhooks'],
    ['Build an automation', 'automations'],
  ]],
  ['Users', 'Account and team', [
    ['Manage account access', 'account'],
    ['Invite team members', 'team'],
    ['Set up phone notifications', 'iphone-app'],
  ]],
]

function HelpTopics() {
  return <div className="help-directory">
    <div className="help-section-title"><h2>Browse topics</h2><a href="/help">All articles →</a></div>
    <div className="help-topics">
      {topics.map(([icon, name, links]) => <section key={icon}>
        <h3><img src={'/icons/' + icon + '.svg'} width="22" height="22" alt="" />{name}</h3>
        {links.map(([label, slug]) => <a key={slug} href={'/help/' + slug}>{label}</a>)}
      </section>)}
    </div>
    <div className="help-section-title help-assist">
      <h2>Still need help?</h2>
      <a href="https://feedback.paysum.io/?support=1">Contact support ↗</a>
    </div>
  </div>
}
