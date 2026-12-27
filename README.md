# Paysum Help Center

The build renders public guides into static HTML, including the sidebar, article text, language links and metadata. No translation service or JavaScript is needed to read a localized article. Search downloads one language index when opened.

## Local development

Use Node.js 24 and run `npm ci`. Run `npm run dev` for a local preview on [port 4100](http://127.0.0.1:4100). Set `PORT` to change the port. Restart the preview to rebuild. Run `npm test` and `npm run build` before a release. The build checks local links, assets, anchors, metadata and language alternates. The output is in `out/`. The English Pagefind index is retained for existing clients.

Localized dashboard screenshots are shared with Docs and the marketing site. The preview server reads them from `../storefront/edge/i18n/previews` or `PAYSUM_PREVIEW_DIR`. If a local file is missing it redirects only known screenshot paths to the published Help site.

## Authoring

- Keep articles in `help/*.mdx` and list them in `docs.json`. Article URLs use `/help/<slug>` in English and a lowercase language prefix elsewhere, for example `/sv/help/add-product`. Keep slugs and section anchors stable for shared links.
- Use quoted titles and descriptions, single-line paragraphs, numbered steps, level-two headings, notes, inline links, bold text and inline code. Screenshots use light and dark WebP pairs with matching names. Use sample store data.
- After capturing translated screenshots with `scripts/docs/capture-localized.mjs` in the web app, run `node scripts/preview-manifest.mjs` in this repository. Pass a capture directory as the first argument to use a different local source. Check in `app/preview-manifest.json` and publish the matching language assets before releasing Help.
- The build reads the language list in `locales/languages.json`. Each catalog maps the English source to complete translated messages. Keep link labels in square brackets in the same order. Keep inline code intact. The destinations are in the article source. Update all catalogs alongside source changes.
- Edit the shell, article templates and CSS in `app/`. The icon sprite is generated during the build. Each picker flag in `icons/flags/` is a separate SVG from the web repository’s `apps/web/public/flags/` directory. Copy the corresponding SVG and retain its license when adding a country. Keep the mapping in `app/shell.mjs` in sync.

Both sitemaps are advertised in `robots.txt`. The English sitemap remains at `/sitemap.xml`, and the other locales are listed in `/sitemap-languages.xml`.
