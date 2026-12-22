import { Globe } from 'lucide-react'
import FooterStatus from './FooterStatus'
import PaysumWordmark from './PaysumWordmark'

const socials = [
  { label: 'Discord', href: 'https://discord.paysum.io', path: 'M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.445.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.363 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z' },
  { label: 'GitHub', href: 'https://github.com/Paysum', path: 'M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.38-.01 2.49-.01 2.83 0 .26.18.59.69.48A10.04 10.04 0 0 0 22 12.26C22 6.58 17.52 2 12 2' },
  { label: 'X', href: 'https://x.com/paysumhq', path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z' },
]

const groups = {
  Product: { 'Paysum Dashboard':'/merchant', Storefront:'/features/storefront', Payments:'/features/payments', Delivery:'/features/delivery', Solutions:'/solutions', Pricing:'/pricing', Feedback:'https://feedback.paysum.io/?from=paysum', Roadmap:'https://feedback.paysum.io/roadmap?from=paysum' },
  Developers: { 'Developer documentation':'https://docs.paysum.io', API:'https://docs.paysum.io/api', 'Paysum Relaunched':'/relaunch', Changelog:'/changelog', GitHub:'https://github.com/Paysum' },
  Company: { About:'/about', Blog:'/blog', 'Help Center':'https://help.paysum.io', Contact:'/contact', Discord:'https://discord.paysum.io' },
  Legal: { Terms:'/legal/terms', Privacy:'/legal/privacy', Refunds:'/legal/refund', 'Acceptable use':'/legal/acceptable-use', 'All policies':'/legal', 'Report abuse':'/report-abuse' },
}

export default function HelpFooter() {
  return <footer id="footer" className="site-end" data-pagefind-ignore>
    <div className="end-grid">
      <div>
        <a href="https://paysum.io">
          <PaysumWordmark />
        </a>
        <p>Hosted storefronts for license keys, digital downloads and Discord roles.</p>
        <address><strong>Nelson Cybersecurity LLC</strong>1317 Edgewater Dr #6111<br/>Orlando, FL 32804<br/>US</address>
      </div>
      {Object.entries(groups).map(([title, links]) => <nav key={title} aria-label={title}>
        <h2>{title}</h2>
        <ul>
          {Object.entries(links).map(([name, url]) => (
            <li key={name}>
              <a href={new URL(url,'https://paysum.io').href}
                {...(url.startsWith('https:') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>)}
    </div>
    <div className="end-row">
      <div className="end-info">
        <span>© {new Date().getFullYear()} Nelson Cybersecurity LLC</span>
        <button type="button" data-language-button="" aria-haspopup="dialog" translate="no">
          <Globe size={15} aria-hidden="true" />Language
        </button>
      </div>
      <div className="end-links">
        {socials.map(({ label, href, path }) => (
          <a className="end-social" key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={path} />
            </svg>
          </a>
        ))}
        <FooterStatus />
      </div>
    </div>
  </footer>
}
