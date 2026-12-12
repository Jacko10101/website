# devlinops.com

[![checks](https://github.com/Jacko10101/website/actions/workflows/checks.yml/badge.svg)](https://github.com/Jacko10101/website/actions/workflows/checks.yml)

Jack Devlin’s platform engineering portfolio: [devlinops.com](https://www.devlinops.com).

## Design and browsing

The portfolio leads with working software. Warm paper, forest ink and one terracotta accent frame real product screens. Inter carries the reading hierarchy, Newsreader sets the second line of a heading and the decks, and JetBrains Mono is reserved for labels and data.

- The homepage introduces Jack’s role, then opens Heimdall: several real screens, one point each, which visitors can switch between, enlarge and inspect at full resolution. Nightshift follows on a dark ground with its own screens and the path of one security fix from scan to production. Clarity comes third, then the three platforms underneath, the research and the Lab.
- `/projects` is an ordered list of eight projects, with plain descriptions, contribution summaries and status. Each row has one link. Mobile prioritises these descriptions over thumbnails.
- Case studies introduce the problem, contribution and outcome before the technical read. Figures sit inside the section they explain. Each of the two lead case studies ends with what the system does not do.
- About uses a straight portrait frame and a chronological account of work and education. Contact gives an email address, the CV and GitHub.
- The Lab opens with four experiment entry points. The platform whiteboard and the layer illustration remain available in expandable sections. The cluster demo is at `/lab#scheduler`.

## Content and evidence

| Route | Project |
| --- | --- |
| `/projects/heimdall` | Which environments each ticket is running in, and whether it is done |
| `/projects/nightshift` | Scheduled upkeep: pipeline bumps, security fixes followed to production, review |
| `/projects/clarity` | Natural-language database insights and downloadable reports |
| `/projects/pipeline-platform` | Shared CI/CD, GitOps integration and post-deploy verification |
| `/projects/observability` | Connected metrics, logs, traces and actionable alerts |
| `/projects/ai-gateway` | Shared model access, workload identity and usage attribution |
| `/projects/ml-scheduler` | MSc research into Kubernetes recovery under limited capacity |
| `/projects/smart-home` | Local home automation on K3s |

Facts in the Heimdall and Nightshift case studies were re-derived from the code in November 2026; anything that could not be verified was cut or reworded. The site preserves colleagues’ contributions to Clarity, the gateway and shared delivery. Nightshift never merges: every change it opens is reviewed and merged by a person, and the case study says what it does not do. The research separates the main comparison from the five pairs in the label-mismatch experiment and does not claim production performance.

Product screens are captures of the real interfaces. Before capture, service names, people, ticket keys, hashes, versions and figures are replaced with samples in the page, and each image is checked by eye afterwards. Screenshot values are not portfolio outcome metrics. Architecture summaries and the Nightshift flow are illustrations and are labelled as such. No screenshot names a customer.

The availability wording is driven by `seeking` in `lib/profile.ts`. While it is false the site says where Jack works and how to reach him, and nothing about roles, start dates, relocation or work rights.

## Implementation

Next.js 16 App Router, React 19, TypeScript and Tailwind 4. Content routes are prerendered.

- `lib/case-studies.ts` holds the stories. `lib/projects.ts` derives the ordered registry used by navigation, the sitemap, terminal and career database.
- `lib/profile.ts` holds personal facts; `lib/experience.ts` feeds About and structured data.
- `components/work-case-study.tsx` supplies reading orientation and summary structure. `case-evidence.tsx` selects the lead evidence for a project and `case-inserts.tsx` places figures inside a section. Existing demos keep their original behaviour.
- `lib/screens.ts` lists every product screen, the tour views and the figures used inside case studies, with their dimensions and captions.
- `product-image.tsx` provides a keyboard-accessible native image dialog, original-resolution view and original-file link. `product-tour.tsx` shows a set of real screens for one product; `fix-flow.tsx` draws one security fix from scan to production; `delivery-walkthrough.tsx` shows the four containers of a run where a model writes code.
- `app/globals.css` owns base tokens and resets; `design-system.css` owns shared chrome and evidence components; `folio.css` owns inner pages; `landing.css` owns the homepage. `instruments.css` contains retained demo styles. Colour tokens live in `globals.css` and at the top of `design-system.css`.
- The terminal and incident simulator are available from the footer and mobile menu. Press `/` for the terminal; try `inspect nightshift`, `compare`, `sql` or `oncall`. These are optional ways to explore information also available on normal pages.
- `next.config.ts` captures build provenance and security headers. Production CSP permits the SQLite WebAssembly engine without general `unsafe-eval`.
- Vercel deploys on a push to `main`. Local edits and previews do not publish.

## Running and checking

```sh
npm ci
npm run dev -- --port 3111
npm run typecheck
npm run lint
npm test
npm run build
npm start -- -p 3112
```

Against the production server:

```sh
node scripts/check-viewports.mjs http://localhost:3112
node scripts/check-surfaces.mjs http://localhost:3112
node scripts/review-design.mjs http://localhost:3112
```

Browser scripts use Chrome DevTools Protocol and accept `CHROME_PATH`. Viewport checks cover every route at 320, 390, 767, 768, 1024 and 1440 pixels, including status, console errors, overflow and keyboard menu use. Surface checks exercise terminal focus and handoff, incident practice and timed modes, SQL, project demos, recorded research, keyboard node failure, image enlargement, product-view selection, Nightshift’s fix flow and run stages, and reduced motion.

The design script captures every page at 390 and 1440 pixels, both full-page and viewport screenshots. Output defaults to `portfolio-design-review` in the OS temporary directory; `DESIGN_CAPTURE_DIR` and `DESIGN_CAPTURE_PREFIX` can override it. Add `--dev` for a development server (production CSP is still checked by default).

The optional contact form requires `NEXT_PUBLIC_WEB3FORMS_KEY`. Without it, the contact page offers email. No configuration is needed for the rest of the site. `npm run build -- --webpack` is available as an alternative compiler.
