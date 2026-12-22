import Link from 'next/link'
import { ArrowUpRight, ArrowRight, BookOpen, Cable, ChevronRight, CircleUserRound, CreditCard, PackageOpen, ReceiptText, RotateCcw, Store, TicketCheck } from 'lucide-react'
import HelpSearch from './HelpSearch'
import config from '../docs.json'

const topics = [
  [Store, 'Store setup', [['create-store', 'Create your first store'], ['import', 'Import an existing catalog'], ['custom-domain', 'Connect a custom domain']]],
  [PackageOpen, 'Products & delivery', [['add-product', 'Add a product'], ['sell-file', 'Deliver a download'], ['discord-roles', 'Assign Discord roles']]],
  [CreditCard, 'Payments', [['turn-on-payments', 'Connect a payment method'], ['crypto-coins', 'Accept crypto'], ['withdraw', 'Withdraw funds']]],
  [ReceiptText, 'Orders', [['orders', 'Review pending orders'], ['buyer-missing-order', 'Trace a missing delivery'], ['refund', 'Refund a buyer']]],
  [Cable, 'Integrations', [['external-services', 'Connect a storefront app'], ['shopify-sync', 'Sync with Shopify'], ['api-key', 'Create an API key']]],
  [CircleUserRound, 'Account & team', [['account', 'Manage account access'], ['team', 'Invite a teammate'], ['premium', 'Manage Premium']]],
]

function countArticles(groups) {
  return groups.reduce((count, item) => count + (typeof item === 'string'
    ? Number(item.startsWith('help/')) : countArticles(item.pages)), 0)
}

export default function HelpHome() {
  return <div className="help-home">
    <div className="help-intro">
      <h1>How can we help?</h1>
      <HelpSearch />
      <div className="help-shortcuts">
        <Link href="/help/find-my-order"><TicketCheck /> Find my order</Link>
        <Link href="/help/request-refund"><RotateCcw /> Request a refund</Link>
        <Link href="/help/account"><CircleUserRound /> Sign-in help</Link>
      </div>
    </div>
    <div className="help-topic-heading">
      <h2>Seller guides</h2>
      <Link href="/help">All {countArticles(config.navigation.groups)} articles <ArrowRight /></Link>
    </div>
    <div className="help-topics">
      {topics.map(([Icon, title, links]) => <section key={title}>
        <h3><Icon aria-hidden="true"/>{title}</h3>
        {links.map(([slug, label]) => <Link key={slug} href={'/help/' + slug} prefetch={false}>
          {label}<ChevronRight aria-hidden="true" />
        </Link>)}
      </section>)}
    </div>
    <div className="help-more">
      <Link href="/help#checkout"><BookOpen /> Troubleshoot checkout</Link>
      <a href="https://status.paysum.io/">Service status <ArrowUpRight /></a>
      <a href="https://feedback.paysum.io/?support=1">Contact support <ArrowUpRight /></a>
    </div>
  </div>
}
