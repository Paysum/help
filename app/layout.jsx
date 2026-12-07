import Script from 'next/script'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import 'nextra-theme-docs/style.css'
import './theme.css'
import SupportChat from './support-chat'

export const metadata = {
  metadataBase: new URL('https://help.paysum.io'),
  title: { default: 'Paysum Help Center', template: '%s | Paysum Help' },
  description: 'Tutorials and troubleshooting for Paysum buyers and sellers.',
  icons: '/logo/favicon.png',
}

export default async function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head color={{ hue: 215, saturation: 88 }}><meta name="application-name" content="Paysum Help Center" /></Head>
      <body>
        <Layout
          navbar={<Navbar logo={<span className="help-brand"><img src="/logo/favicon.png" width="28" height="28" alt="" />Paysum Help Center</span>}>
            <a href="https://dashboard.paysum.io">Dashboard</a>
            <SupportChat />
          </Navbar>}
          pageMap={await getPageMap()}
          nextThemes={{ defaultTheme: 'dark' }}
          sidebar={{ defaultMenuCollapseLevel: 1 }}
          toc={{ title: 'On this page' }}
          editLink={null}
          feedback={{ content: null }}
          footer={<Footer><a href="/help">All articles</a><a href="https://docs.paysum.io">Developer docs</a></Footer>}
        >
          {children}
        </Layout>
        <Script src="/legacy-links.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
