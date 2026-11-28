# PaySum Help

This Mintlify site serves buyers and sellers. Developer documentation stays at
`docs.paysum.io`.

Run `npx mint dev --port 3334` from this directory to preview the site. Run
`npx mint broken-links` to check local links.

## Publish

Create a new **Site** in the PaySum Mintlify organization and connect this
repository on `main`, with the content directory set to the repository root.
Verify the Mintlify preview before connecting `help.paysum.io`. Do not change
the `docs.paysum.io` project or its DNS.

Every article from the previous site keeps its `/help/<slug>` path. The `/help`
landing page redirects to `/`, and old article fragments still open the matching
article. Dashboard screenshots use the public PaySum assets.
