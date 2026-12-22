const groups = {
  Product: { 'Paysum Dashboard':'/merchant', Storefront:'/features/storefront', Payments:'/features/payments', Delivery:'/features/delivery', Solutions:'/solutions', Pricing:'/pricing', Feedback:'https://feedback.paysum.io/?from=paysum', Roadmap:'https://feedback.paysum.io/roadmap?from=paysum' },
  Developers: { Docs:'https://docs.paysum.io', API:'https://docs.paysum.io/api', Changelog:'/changelog', GitHub:'https://github.com/Paysum' },
  Company: { About:'/about', Blog:'/blog', Help:'https://help.paysum.io', Contact:'/contact', Discord:'https://discord.paysum.io' },
  Legal: { Terms:'/legal/terms', Privacy:'/legal/privacy', Refunds:'/legal/refund', 'Acceptable use':'/legal/acceptable-use', 'All policies':'/legal', 'Report abuse':'/report-abuse' },
}

export default function HelpFooter() {
  return <footer className="site-end" data-pagefind-ignore>
    <div className="end-grid">
      <div>
        <a href="https://paysum.io">
          <img className="help-logo-light" src="/logo/light.svg" width="128" height="28" alt="Paysum" />
          <img className="help-logo-dark" src="/logo/dark.svg" width="128" height="28" alt="Paysum" />
        </a>
        <p>Hosted storefronts for license keys, digital downloads and Discord roles.</p>
        <address>Nelson Cybersecurity LLC<br/>1317 Edgewater Dr #6111<br/>Orlando, FL 32804<br/>US</address>
      </div>
      {Object.entries(groups).map(([title, links]) => <nav key={title} aria-label={title}>
        <strong>{title}</strong>
        {Object.entries(links).map(([name,url]) => <a key={name} href={new URL(url,'https://paysum.io').href}>{name}</a>)}
      </nav>)}
    </div>
    <div className="end-row">
      <span>© {new Date().getFullYear()} Nelson Cybersecurity LLC</span>
      <button type="button" data-language-button="" aria-haspopup="dialog">Language</button>
      <a href="https://discord.paysum.io">Discord</a>
      <a href="https://github.com/Paysum">GitHub</a>
      <a href="https://x.com/paysumhq">X</a>
      <a href="https://status.paysum.io">System status</a>
    </div>
  </footer>
}
