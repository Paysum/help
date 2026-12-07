import nextra from 'nextra'

export default nextra({ search: { codeblocks: false } })({
  output: 'export',
  images: { unoptimized: true },
})
