import GuideImage from './app/GuideImage'
import HelpHome from './app/HelpHome'
import { Children, isValidElement } from 'react'
import {
  PackageSearch, Store, Layers, CreditCard, Plug, UserRound, Import, MessagesSquare,
  Wallet, Globe, Ticket, ShoppingBag, FileText,
} from 'lucide-react'
import HelpSearch from './app/HelpSearch'
import { Callout } from 'nextra/components'
import { useMDXComponents as getThemeComponents } from 'nextra-theme-docs'

const themeComponents = getThemeComponents()

function Frame({ caption, children }) {
  return <figure className="tutorial-frame">
    {Children.map(children, child => {
      if (!isValidElement(child) || !child.props.src?.startsWith('/images/dashboard/')) return child
      return <GuideImage className={child.props.className} src={child.props.src} alt={child.props.alt}>{child}</GuideImage>
    })}
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
}

function Note({ children }) {
  return <Callout type="info">{children}</Callout>
}

const icons = {
  Box: PackageSearch, Shop2: Store, Layers, Card: CreditCard, Plug, Users: UserRound,
  Download: Import, Discord: MessagesSquare, Wallet, Global: Globe, Ticket, Bolt: ShoppingBag,
}

function GuideIcon({ name }) {
  const Icon = icons[name.split('/').pop().replace('.svg', '')] ?? FileText
  return <Icon className="help-symbol" size={20} strokeWidth={1.8} aria-hidden="true" />
}

function Card({ title, href, icon, children }) {
  return <a className="tutorial-card" href={href}><strong>{icon && <GuideIcon name={icon} />}{title}</strong><span>{children}</span></a>
}

export function useMDXComponents(components) {
  return {
    ...themeComponents,
    Frame,
    Note,
    Card,
    CardGroup: ({ children }) => <div className="help-card-grid">{children}</div>,
    SupportLinks: () => <div className="help-contact"><a href="https://feedback.paysum.io/?support=1">Message support ↗</a><a href="https://status.paysum.io/">Service status ↗</a></div>,
    HelpSearch,
    HelpHome,
    ...components,
  }
}
