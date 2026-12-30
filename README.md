# ProWorx Detailing website

Live site: https://www.proworxdetailing.com (Cloudflare Pages project `proworx-website`, deploys from `main`).

React 19, TypeScript, Tailwind CSS, Vite and Bun. It is a static site with no database or separate backend.

## Changing content

| What | Where |
|---|---|
| Phone, email, address, hours, booking and social links | `src/data/siteContent.json` → `siteConfig` |
| Add-on list on the Services page | `src/data/siteContent.json` → `services` |
| Photo used in each photo slot | `src/data/siteContent.json` → `photos`, files in `public/images` |
| Package and maintenance plan prices | ProWorx Ops app. The build reads them from its price feed |

A new JPG or PNG in `public/images` also needs `-640w.webp`, `-960w.webp` and `-1200w.webp` copies next to it.

## Commands

```bash
bun install
bun run dev      # local preview
bun run build    # production build in dist/
```

Push any branch other than `main` for a preview at `https://<branch>.proworx-website.pages.dev`.
Redirects and headers live in `vercel.json`. `scripts/cf-pages-config.mjs` converts them for Cloudflare.
