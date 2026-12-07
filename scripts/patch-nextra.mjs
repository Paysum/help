import { readFile, writeFile } from 'node:fs/promises'

// Nextra 4.6.1 strips children before validating layout props (shuding/nextra#5036).
const path = new URL('../node_modules/nextra-theme-docs/dist/layout.js', import.meta.url)
const original = 'LayoutPropsSchema.safeParse(themeConfig)'
const patched = 'LayoutPropsSchema.safeParse({ children, ...themeConfig })'
const source = await readFile(path, 'utf8')
if (source.includes(original)) await writeFile(path, source.replace(original, patched))
else if (!source.includes(patched)) throw new Error('Review the Nextra layout compatibility patch.')
