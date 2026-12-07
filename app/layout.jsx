import Script from 'next/script'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import 'nextra-theme-docs/style.css'
import './theme.css'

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
            <a className="help-nav-link" href="https://dashboard.paysum.io">Dashboard</a>
          </Navbar>}
          pageMap={await getPageMap()}
          nextThemes={{ defaultTheme: 'dark' }}
          copyPageButton={false}
          sidebar={{ defaultMenuCollapseLevel: 1 }}
          toc={{ title: 'On this page' }}
          editLink={null}
          feedback={{ content: null }}
          footer={<Footer><a href="/help">All articles</a><a href="https://docs.paysum.io">Developer docs</a></Footer>}
        >
          {children}
        </Layout>
        <Script id="paysum-crisp-config" strategy="beforeInteractive">
          {"window.$crisp = window.$crisp || []; window.CRISP_WEBSITE_ID = 'e4e4a31b-1d51-41d9-b06f-7281dfe1c392';"}
        </Script>
        <Script src="https://client.crisp.chat/l.js" strategy="lazyOnload" />
        <Script src="/legacy-links.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
