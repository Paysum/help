import { readFile, writeFile } from 'node:fs/promises'

// Nextra 4.6.1 strips children before validating layout props (shuding/nextra#5036).
const path = new URL('../node_modules/nextra-theme-docs/dist/layout.js', import.meta.url)
const original = 'LayoutPropsSchema.safeParse(themeConfig)'
const patched = 'LayoutPropsSchema.safeParse({ children, ...themeConfig })'
const source = await readFile(path, 'utf8')
if (source.includes(original)) await writeFile(path, source.replace(original, patched))
else if (!source.includes(patched)) throw new Error('Review the Nextra layout compatibility patch.')

// The edge serves the same static guide at /sv/help/... and /help/....
// Keep Nextra's sidebar and active page on the exported route during hydration.
const hook = new URL('../node_modules/nextra/dist/client/hooks/use-fs-route.js', import.meta.url)
const route = await readFile(hook, 'utf8')
const localized = String.raw`const pathname = usePathname().replace(/^\/(?:en|sv|es|fr|de|it|pt-br|nl|da|nb|fi|pl|tr|id|th|vi|ja|ko|zh-hans|zh-hant|ar|hi|ru|uk)(?=\/|$)/, "") || "/";`
const plain = 'const pathname = usePathname();'
if (route.includes(plain)) await writeFile(hook, route.replace(plain, localized))
else if (!route.includes(localized)) throw new Error('Review the Nextra language path compatibility patch.')
