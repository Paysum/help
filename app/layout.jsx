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
  openGraph: { images: [{ url: 'https://paysum.io/banner-image.png', width: 1200, height: 630 }] },
}

export default async function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head color={{ hue: 215, saturation: 88 }}><meta name="application-name" content="Paysum Help Center" /></Head>
      <body>
        <Layout
          navbar={<Navbar logo={<span className="help-brand">
            <img className="help-logo-light" src="/logo/light.svg" width="112" height="24" alt="Paysum" />
            <img className="help-logo-dark" src="/logo/dark.svg" width="112" height="24" alt="Paysum" />
            Help Center
          </span>}>
            <a className="help-nav-link" href="https://feedback.paysum.io/?support=1">Support ↗</a>
            <a className="help-nav-link" href="https://dashboard.paysum.io">Dashboard</a>
          </Navbar>}
          pageMap={await getPageMap()}
          nextThemes={{ defaultTheme: 'light' }}
          copyPageButton={false}
          sidebar={{ defaultMenuCollapseLevel: 2 }}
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
