# _foundry.energy: Foundry's website at foundry.energy (Fresh 2 on Fly)

This file provides guidance to Claude Code (claude.ai/code) when working with
code in this repository.

## Project Overview

The Foundry website (brand "Foundry"; formerly Microgrid Foundry) - a Fresh 2.x
(Deno) website for a national operator of community-owned energy systems in the
UK. The site showcases energy communities (Water Lilies in Bristol, Hazelmead in
Bridport) and handles contact form submissions.

## Build and Development Commands

```bash
PORT=8770 deno task dev   # Dev server — 8770 is this site's slot in ~/DEV_PORTS.md
deno task build           # Build for production
deno task check           # fmt check, lint and type check — keep this passing
deno fmt && deno lint     # Format and lint
deno task test            # Run tests with coverage
```

Dependencies are pinned through `deno.lock` (committed). After changing
`deno.json` imports, run `deno install` and commit the updated lock file.

## Deployment

The site runs on **Fly.io** only, as two apps in org `microgridfoundry` (region
`lhr`). Deploys are **manual** — merging to `main` deploys nothing.

|         | prod                                                | prev                                                     |
| ------- | --------------------------------------------------- | -------------------------------------------------------- |
| App     | `foundry-energy-mgf`                                | `foundry-energy-mgf-prev`                                |
| URL     | https://foundry.energy (+ www)                      | https://prev.foundry.energy                              |
| Config  | `fly.toml` (`APP_ENV=prod`, 1 machine always on)    | `fly.prev.toml` (`APP_ENV=prev`, scales to zero)         |
| Deploy  | `fly deploy --remote-only` (from `main`)            | `fly deploy -c fly.prev.toml --remote-only` (any branch) |
| Doppler | `foundry-energy-mgf` → `prod`, synced automatically | `foundry-energy-mgf` → `prev`, synced automatically      |

**`main` is what is live on foundry.energy.** Changes reach it through a release
branch (Damon, 2026-12-19):

1. Feature branch → local (`PORT=8770 deno task dev`).
2. PR the feature branch into the current release branch (now
   `release/foundry`). Several feature branches can go into one release.
3. Deploy the release branch to prev and review at prev.foundry.energy.
4. To go live (Damon's word only): PR the release branch into `main`, merge,
   then deploy `main` to prod.

Never deploy anything but `main` to prod. If something lands on `main` while a
release is open, merge `main` into the release branch. Prev is shared: the last
deploy wins.

`APP_ENV` (read by `lib/env.ts`) drives the differences: on prev every response
carries `X-Robots-Tag: noindex, nofollow`, `/robots.txt` disallows everything,
and the debug page shows PREVIEW.

**Prod details**

- Serves https://foundry.energy and https://www.foundry.energy (Fly certs; DNS
  in DNSimple: apex A `66.241.125.129` / AAAA `2a09:8280:1::1ff:bc4:0`, `www`
  CNAME → `foundry-energy-mgf.fly.dev`).
- `microgridfoundry.uk` and `www.microgridfoundry.uk` are DNSimple URL records
  that 301 to https://foundry.energy, keeping the path. Keep the domain
  registered — old links and mail depend on it.
- Built from `Dockerfile`: Deno 2.9.7, `deno install --frozen`, then
  `deno task build`. Keep `.gitignore` in the Docker context — Tailwind uses it
  to skip `node_modules` when scanning for classes.
- Secrets live in Doppler project `foundry-energy-mgf` (`local`/`prev`/`prod`)
  in the **mgf** workplace (not Simtricity). Doppler is canonical: change values
  in Doppler, never on Fly directly. Two Fly integrations, each with an
  app-scoped deploy token, push the configs and restart the machines:
  `fly-foundry-energy-mgf` (`prod` → `foundry-energy-mgf`) and
  `fly-foundry-energy-mgf-prev` (`prev` → `foundry-energy-mgf-prev`). Fly lists
  synced secrets as "Staged"; the restart applies them anyway.
- The Doppler CLI is logged into the mgf workplace for
  `/Users/damonrand/operators/mgf` only (`doppler login --scope …`); elsewhere
  it uses Simtricity. Check with `doppler me` from this repo.
- Contact form mail: Resend **foundry** account, sending-only keys
  `foundry-energy-mgf-prod` / `foundry-energy-mgf-prev` (restricted to
  `microgridfoundry.uk`, the only verified sending domain there). Sender
  `The Foundry <website@microgridfoundry.uk>`. prod → `hello@foundry.energy`
  (ImprovMX); prev → the mock mailbox `damon@acme.simtricity.com`, readable with
  `/simt-local:resend mailbox list`. Open item: verify `foundry.energy` in
  Resend and switch the sender.

**Prev details:** `prev` CNAME → `foundry-energy-mgf-prev.fly.dev` in DNSimple,
with a Fly cert. The first request after idling wakes the machine (a second or
two).

History: the site ran on Deno Deploy (app `microgridfoundry-uk`, org `simt`)
until the 2026-11-12 cut-over; that app and the old Fly app of the same name
have both been deleted.

**Gotcha — build inside a dot-directory.** Fresh's build skips `static/` when
the repo path contains a folder starting with `.` (e.g. a worktree under
`.claude/worktrees/`). A production build there serves no CSS or images. Build
from a normal path (or in Docker) when testing `deno task build`.

## Architecture

### Tech Stack

- **Framework**: Fresh 2.x (Deno's full-stack framework)
- **Styling**: Tailwind CSS 4.x via `@fresh/plugin-tailwind` (configured in
  `static/styles.css`; there is no `tailwind.config.ts`)
- **Runtime**: Deno
- **Email**: Resend API (v6) for the contact form

### Fresh 2.x Handler Pattern

Handlers in Fresh 2.x accept only ONE argument (context), not two:

```typescript
import type { HandlerByMethod } from "fresh";

// ✅ CORRECT
export const handler: HandlerByMethod<unknown, unknown> = {
  async POST(ctx) {
    const req = ctx.req; // Access request via ctx.req
    // ...
  },
};

// ❌ WRONG - Don't use (req, ctx) signature
```

To set a page's status code, return `page(undefined, { status })` from a handler
(see `routes/_404.tsx`).

### Project Structure

```
routes/           # File-system based routing
  api/contact.ts  # Contact form API endpoint (Resend email)
  index.tsx       # Homepage: photo hero, project cards, offer tiles, CTA band
  projects.tsx    # Our projects
  how-we-work.tsx # How we work (four steps) + who we work with
  impact.tsx      # Our impact (qualitative)
  about.tsx       # Mission + who we are
  contact.tsx     # Contact page
  debug.tsx       # Debug/diagnostics page
  _404.tsx        # Not-found page (returns HTTP 404)
  robots.txt.ts   # /robots.txt — Disallow all on prev, Allow on prod
components/       # Server-side rendered components (Nav, Hero, Mission, WhatWeDo,
                  # Communities = "Our projects", Impact, Team, Contact, Footer)
islands/          # Interactive client-side components (ContactForm)
lib/versions.ts   # Reads deno.json imports for the debug page
lib/env.ts        # appEnv(): prod / prev / local from APP_ENV
static/           # Static assets served at root path (/filename.jpg)
_assets_src/      # Higher-resolution image masters (not served)
```

### Static Assets

Files in `/static/` are served at the root URL path:

- `/static/wlce-droneshot.png` → accessible at `/wlce-droneshot.png`
- `/static/hazelmead-people.jpg` → accessible at `/hazelmead-people.jpg`

Keep served images web-sized (the Hazelmead JPG is 1600px wide). Higher-res
masters live in `_assets_src/` (e.g. `hazelmead-people.jpg`, 2400px). Downscale
camera originals to ~2400px JPEG before committing — never commit multi-MB
files.

## Brand and copy

The brand is **Foundry** (not "The Foundry"; domain foundry.energy). Decisions
of 2026-12-19 are in `~/operators/mgf/_business_model/SESSION.md`. Rules for
site copy:

- **Who Foundry is:** "Foundry is a not-for-profit Community Interest Company:
  the smart local energy operator for communities." The descriptor is **smart
  local energy operator for communities**.
- **What Foundry does:** works with communities across **the whole life** of
  their smart local energy systems, including helping them **secure impact
  capital** for their projects, and operates those systems for the long term.
  Say "the whole life" as one idea; **never enumerate** it as a list of roles or
  steps. Smart local energy systems need an operator (Foundry) and a software
  platform (Simtricity).
- Foundry **does not sell energy**: it helps the communities that do. Grids may
  be public or private (Bristol Power Co-op is a core case); private wires are
  not core.
- **Legal line (footer):** "Foundry for Communities CIC, trading as Foundry.
  Company number 11780032." The conversion is filed on 21 Dec 2026; until Damon
  says to cut live, this naming is **prev only**. Prod keeps the older site.
- **Names to avoid:** "The Foundry", "Foundry Energy", anything with "Local
  Energy" (too close to Energy Local).
- Never say "microgrid". The old legal name "Microgrid Foundry Limited" no
  longer appears on the site.
- What we help build: **smart local energy systems**. Water Lilies and Hazelmead
  may still be described in their own terms (smart grid, local grid).
- **Pending Anna's pass:** the Model and Who rules below date from 26 Nov
  (investor-first) and still govern /about's Mission section, How we work, the
  yellow band, the Impact and Projects intros and the closing band. They will be
  re-angled to helping communities, including securing capital.
- **Model** (26 Nov): Foundry is focused on one thing — securing impact capital
  from a small group of investors and managing its deployment with communities.
  Say it positively; never list what we don't do. **How we work** is one story
  in four steps: partner with impact investors; develop projects with
  communities; run them for the long term (operation, battery optimisation);
  report lasting outcomes.
- **Who** (26 Nov): impact investors are who we serve; communities (community
  energy companies in **England and Wales**) own the projects and keep the
  benefit; local authorities and housing associations are partners alongside
  them.
- **Where the money goes**: investors' capital goes directly into the projects
  and the outcomes they deliver. Never frame it as lowering Foundry's own costs
  or overheads.
- **Words for beneficiaries**: "communities that have the most to gain", or
  "often left out of the energy transition". Not "low income", "left behind" or
  "vulnerable".
- **No prices, and no numbers about future plans** (targets, scale, MWh,
  turnover). Those go to funders in private PDFs; the site makes the qualitative
  case. Facts about projects we already run (homes, kW, kWh, EV points,
  investment) stay. The pay-for-outcomes model (investors pay per megawatt hour
  of clean energy delivered) is described in words on /how-we-work and /impact —
  the unit, never a price.
- The context paragraphs on /about come from Anna's 19 Nov 2026 document
  (`~/operators/mgf/_business_model/sources/`).
- Keep place names unbroken where they could wrap
  (`<span className="whitespace-nowrap">England and Wales</span>`).

## Design

Brand tokens come from `~/operators/mgf/_brand/foundry-slides/tokens` and live
in `static/styles.css` (`@theme`): `ink` navy, `brand` blue, `sun` yellow,
`paper`, `mist`; Titillium Web for headings (`font-display`), Inter for body.
Fonts are served from `static/fonts/`.

- Every page opens with a dark photo header (`Hero` or `PageHeader`): a navy
  panel cut on the bolt's diagonal (`.cut-panel`) with a yellow sliver
  (`.cut-strike`). `Nav` sits over it, so a new page needs one of these headers.
- The business model is the solid yellow `PayingForOutcomes` band; `slant` cuts
  its top edge and the section above needs `.slant-room`.
- Projects are full-bleed photo/colour halves with large figures; sequences use
  big numerals under a thick coloured rule (`Steps`).
- Colour is used as solid blocks, not gradients or soft cards. Photos lead.
- Photo masters and their sources: `_assets_src/README.md`.
- The design came from three mocks (A, B, C); C was chosen 2026-11-26. The mocks
  were removed before the release PR (they are in this branch's history, commit
  055e12f).

## Links

- Every mention of Simtricity links to https://simtricity.ai (use
  `components/SimtricityLink.tsx`); simtricity.io no longer resolves.
- Nav and footer link to pages (/projects, /how-we-work, /impact, /about,
  /contact), not in-page anchors.
- Open item: footer "Privacy Policy" and "Terms of Service" link to `#` — no
  pages exist yet.

## Environment Variables

Required for contact form functionality:

- `RESEND_API_KEY` - Resend API key for sending emails (without it the form
  returns 503)
- `CONTACT_EMAIL` - Recipient email (default: hello@foundry.energy)
- `RESEND_FROM_EMAIL` - Sender email (default: onboarding@resend.dev)
- `PORT` - Server port (default: 8000)

## Contact Form API

`POST /api/contact` - Handles contact form submissions with:

- Rate limiting: 3 requests per hour per IP
- Honeypot spam protection
- Email validation
- HTML-escapes all form fields before building the email
- Sends formatted HTML email via Resend

Visit `/debug` to check environment configuration and troubleshoot issues.

## Verifying changes

Use the chrome-devtools MCP for screenshots and browser checks, not Puppeteer or
Playwright scripts. For "no visual change" work, compare full-page screenshots
(desktop 1440 and mobile 390) before and after. The embedded Google Map on
`/contact` renders differently on every load, so ignore it in comparisons.
