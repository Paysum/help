# Paysum Help Center

The Nextra site serves buyer and seller tutorials. Article source stays in
`help/*.mdx` and sidebar order comes from `docs.json`. The build generates
the Nextra content and Pagefind index from those files.

Run `npm ci` and `npm run build` for the static site in `out/`. Use
`npm run dev` for editing. Preview the static build to test search.

Existing article URLs are `/help/<slug>`. The index is at `/help` and old
article fragments still open the matching article. Dashboard captures use
sample store data so public tutorials contain no customer information.
