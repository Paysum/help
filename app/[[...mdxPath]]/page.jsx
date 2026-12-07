import { generateStaticParamsFor, importPage } from 'nextra/pages'
import { useMDXComponents } from '../../mdx-components'

export const generateStaticParams = generateStaticParamsFor('mdxPath')

export async function generateMetadata({ params }) {
  return (await importPage((await params).mdxPath)).metadata
}

const { wrapper: Wrapper } = useMDXComponents()

export default async function Page({ params }) {
  const resolvedParams = await params
  const { default: Content, toc, metadata, sourceCode } = await importPage(resolvedParams.mdxPath)
  return (
    <Wrapper toc={toc} metadata={metadata} sourceCode={sourceCode}>
      <header className="help-article-heading">
        <h1>{metadata.title}</h1>
        {metadata.description && <p>{metadata.description}</p>}
      </header>
      <Content params={resolvedParams} />
    </Wrapper>
  )
}
