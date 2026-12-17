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
    GuideLink: ({ icon, href, children }) => (
      <a className="guide-link" href={href}><img src={'/icons/' + icon + '.svg'} width="21" height="21" alt="" />{children}</a>
    ),
    GuideLinks: ({ children }) => <div className="guide-links">{children}</div>,
    SupportLinks: () => <div className="help-contact"><a href="https://feedback.paysum.io/?support=1">Message support ↗</a><a href="https://status.paysum.io/">Service status ↗</a></div>,
    HelpSearch,
    ...components,
  }
}
