import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import Script from 'next/script'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import GuideLayout from './GuideLayout'
import { navigation } from './navigation'
import HelpFooter from './HelpFooter'
import { Search } from 'nextra/components'
import { ArrowUpRight } from 'lucide-react'
import { Navbar } from 'nextra-theme-docs'
import 'nextra-theme-docs/style.css'
import './theme.css'

const languageVersion = createHash('sha256').update(readFileSync('scripts/paysum-languages.js')).digest('hex').slice(0, 12)

export const metadata = {
  verification: { google: 'wwzxoGx7oUU2KAQJ7HD2ys4OWHA2sZEEngN0BNJtfwk', other: { 'msvalidate.01': '2C127B89DE3B15C48CEFA0B5152D33B9' } },
  metadataBase: new URL('https://help.paysum.io'),
  title: { default: 'Paysum Help Center', template: '%s | Paysum Help' },
  description: 'Tutorials and troubleshooting for Paysum buyers and sellers.',
  icons: '/logo/favicon.png',
  openGraph: { images: [{ url: 'https://paysum.io/banner-image.png', width: 1200, height: 630 }] },
}

export default async function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head color={{ hue: 215, saturation: 88 }}><meta name="application-name" content="Paysum Help Center" /></Head>
      <body>
        <GuideLayout
          navbar={<Navbar logo={<span className="help-brand">
            <img className="help-logo-light" src="/logo/light.svg" width="112" height="24" alt="Paysum" />
            <img className="help-logo-dark" src="/logo/dark.svg" width="112" height="24" alt="Paysum" />
            Help Center
          </span>}>
            <a className="help-nav-link" href="https://feedback.paysum.io/?support=1">Support</a>
            <a className="help-nav-link dashboard-link" href="https://dashboard.paysum.io">Dashboard <ArrowUpRight size={15} aria-hidden="true"/></a>
          </Navbar>}
          search={<Search placeholder="Search Help…" />}
          pages={navigation(await getPageMap())}
          nextThemes={{ defaultTheme: 'light' }}
          copyPageButton={false}
          sidebar={{ defaultMenuCollapseLevel: 1, autoCollapse: false }}
          toc={{ title: 'On this page' }}
          editLink={null}
          feedback={{ content: null }}
          footer={<HelpFooter />}
        >
          {children}
        </GuideLayout>
        <Script src={`/paysum-languages.js?v=${languageVersion}`} strategy="afterInteractive" />
        <Script src="/legacy-links.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
