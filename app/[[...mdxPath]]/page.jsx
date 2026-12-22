import { generateStaticParamsFor, importPage } from 'nextra/pages'
import { ChevronRight } from 'lucide-react'
import { articleTopic } from '../navigation'
import { useMDXComponents } from '../../mdx-components'

export const generateStaticParams = generateStaticParamsFor('mdxPath')

export async function generateMetadata({ params }) {
  const { mdxPath = [] } = await params
  const { metadata } = await importPage(mdxPath)
  return { ...metadata, alternates: { canonical: '/' + mdxPath.join('/') } }
}

const { wrapper: Wrapper } = useMDXComponents()

export default async function Page({ params }) {
  const resolvedParams = await params
  const path = resolvedParams.mdxPath?.join('/')
  const topic = path?.startsWith('help/') && articleTopic(path)
  const { default: Content, toc, metadata, sourceCode } = await importPage(resolvedParams.mdxPath)
  return (
    <Wrapper toc={toc} metadata={metadata} sourceCode={sourceCode}>
      {topic && (
        <nav className="help-trail" aria-label="Breadcrumb" data-pagefind-ignore>
          <a href="/help">All articles</a>
          <ChevronRight size={14} aria-hidden="true" />
          <a href={`/help#${topic.id}`}>{topic.title}</a>
        </nav>
      )}
      {path && <header className="help-article-heading">
        <h1>{metadata.title}</h1>
        {metadata.description && toc[0]?.id !== 'what-this-means' && <p>{metadata.description}</p>}
      </header>}
      <Content params={resolvedParams} />
    </Wrapper>
  )
}
