import { Cards, Callout } from 'nextra/components'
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
    CardGroup: Cards,
    ...components,
  }
}
