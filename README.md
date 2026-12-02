# Namma Virugambakkam · Next.js

The approved Tamil/English Sabarinathan website, rebuilt with the Next.js App Router.

```sh
npm install
npm run dev
```

Open http://127.0.0.1:5203. Production: `npm run build` then `npm start`.

The hero, About, header, contact, resident service markup and footer are Server Components. The map, welfare finder, updates tabs and flag are focused client components. The whistle/flag intro uses an independent native module and a prepaint burgundy gate; it starts without waiting for React hydration. Deep links skip it, and initialization failures restore access to the page.

Only the optimized WebPs and WOFF2 fonts are shipped. The mobile portrait is 62 KB; the primary image set is 54% smaller than the previous version. Sharp settings and before/after sizes are in `docs/asset-optimization.json`. Add future original images to `asset-originals/{images,intro}/` and run `npm run optimize:images`; originals are ignored and stay out of the public build.

## Site identity and sharing

Copy `.env.example` to `.env.local`. Set `SITE_URL` to the final public URL before deployment. Tamil and English pages include canonical URLs, language alternates, Open Graph/Twitter cards, localized descriptions and WebSite structured data. `/robots.txt` and `/sitemap.xml` are generated. `SITE_INDEXABLE=true` enables search indexing; the default remains a design preview. Replace `public/og-image.jpg` or regenerate it with `node scripts/generate-social.mjs` after changing the artwork.

For a GitHub project path set `NEXT_PUBLIC_BASE_PATH=/repository-name`; use `STATIC_EXPORT=true npm run build` (PowerShell: `$env:STATIC_EXPORT='true'; npm run build`). The static output is `.next-export/`. Server deployments retain Next's image optimizer. WebGL textures use the already optimized local WebPs directly.

Complaint, tracking and feedback forms remain clearly marked as unconnected previews. No backend, authentication scaffold, dashboard template or secret configuration is included. Connect the office service API separately when ready.

Checks: `npm run typecheck`, `npm test`, `npm run build`.

## GitHub Pages preview

Editable Next.js source: branch `codex/nextjs-rebuild` in [namma-virugambakkam-preview](https://github.com/Premkumar-AR/namma-virugambakkam-preview/tree/codex/nextjs-rebuild).
The `main` branch contains only the exported website and retains the existing GitHub Pages publishing configuration.

Build the current preview in PowerShell:

```powershell
$env:STATIC_EXPORT = 'true'
$env:NEXT_PUBLIC_BASE_PATH = '/namma-virugambakkam-preview'
$env:SITE_URL = 'https://premkumar-ar.github.io/namma-virugambakkam-preview/'
npm test
npm run build
Remove-Item Env:STATIC_EXPORT, Env:NEXT_PUBLIC_BASE_PATH, Env:SITE_URL
```

Publish the contents of `.next-export/`, including a `.nojekyll` file, to `main`. Export builds use this separate output directory so the local production preview in `.next/` can continue running. Keep preview indexing disabled until the office approves the public content and connects the resident services.
