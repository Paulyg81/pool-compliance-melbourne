# Pool Compliance Melbourne

Static marketing and SEO site for poolcompliancemelbourne.com.au.

## Stack and build

- Astro 7 + Tailwind 4, `output: 'static'`.
- Build: `ASTRO_TELEMETRY_DISABLED=1 npx astro build` (output in `dist/`, 118 pages as of 18 Dec 2026).
- This folder is inside iCloud-synced Documents, and iCloud offloads `node_modules`, so a build here can hang for many minutes. If it stalls, build a copy outside iCloud instead: `git archive HEAD | tar -x -C <tmpdir>`, copy in any uncommitted files, then `npm ci` and build there.

## Deploy

- Cloudflare Pages git integration on `main` (preview at pool-compliance-melbourne.pages.dev). **Pushing to `main` is the deploy.** No deploy command or Cloudflare credential is needed; `wrangler.toml` is not part of the deploy.
- Nothing is reviewed by a person before it goes live. Always build and verify before pushing. Never force-push. If a push fails, stop and report it.

## Source of truth

- `src/config.ts` holds all business facts: phone, email, ABN, form webhook, `PRICING_NOTE`, `DISCLOSURE`, `SERVICES`, `SUBURBS`. Pages and guides should use these constants, not hard-coded values.
- **Referral model (since Dec 2026):** we connect owners with independent BPC-registered inspectors. No prices, flat fees, free re-inspections or scheduling promises anywhere on the site; the inspector quotes directly. The only dollar figure on the site is the $1,600+ non-compliance penalty.
- `FORM_WEBHOOK_URL` is a GHL inbound webhook (workflow "PCM - Website Quote Form"). `ABN` is still a placeholder. Never invent replacements.

## Content

- Collections (schema in `src/content.config.ts`):
  - `src/content/guides/*.md` -> `/guides/[slug]`
  - `src/content/locations/*.md` -> `/locations/[suburb]`. Every location must also be listed in `SUBURBS` in `config.ts`.
- Service pages: `src/pages/services/`. Other pages: home, pricing, about, contact, privacy, terms, 404.
- `content-plan.md` is the guide queue: what's published and what's next, in order.
- `.claude/skills/publish-blog-posts/SKILL.md` is the routine for publishing guides. Follow it exactly.

## House style for guides

- Australian English. 1,200+ words of real substance, ending with an FAQ section.
- Link internally to relevant `/services/` pages.
- `metaTitle` <= 60 characters, `metaDescription` <= 155. Count them; don't estimate.
- Never invent statistics, prices, legal specifics or business details (ABN, licence numbers, inspector names). If a fact isn't established on the site or given by the owner, keep it general.
- Victorian context: pool and spa barriers fall under the Building Regulations; Form 23 is the Certificate of Barrier Compliance; inspectors must be registered with the BPC; barriers are re-certified every 4 years.

## Commits

- Messages describe what changed, e.g. "Add 2 guides: X, Y" or "Add 8 suburb pages: ...".

## Planning docs

- Business and planning docs live one folder up (`../`), e.g. `poolcompliancemelbourne-website-build-guide.md` and `site-update-referral-model-prompt.md`. Read them for context; don't edit them.
