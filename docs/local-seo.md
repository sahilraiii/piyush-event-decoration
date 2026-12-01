# Local SEO: positioning and strategy

Piyush Event & Decoration — Mauranipur, Jhansi district, Uttar Pradesh.

## Positioning (as implemented)

- **Category:** wedding and event decoration service. Explicitly *not* a general event
  management agency (no catering, DJ, photography). This is stated in the About section,
  the "How we work" section, an FAQ answer and the structured data description.
- **Services carried on-page:** wedding decoration, mandap and wedding stage, engagement,
  reception, haldi, mehndi, birthday, anniversary and family functions.
- **Budgets:** every budget, from a single home function to a multi-day wedding. The
  packages are framed as starting points ("Single function", "Wedding", "Large venues")
  with no invented prices or "most popular" claims.
- **Service area:** Mauranipur (base) and Jhansi city, plus "nearby areas of Jhansi
  district — confirm before quoting". No other city is claimed.

## Proposed keyword targets (not verified search data)

No keyword volume or difficulty data was used for this list. These are targeting
hypotheses based on the business model and should be validated in Google Search Console,
Google Keyword Planner and Google Business Profile insights before any page is built
around them.

| Priority | Target (proposed) | Where it is served today |
| --- | --- | --- |
| 1 | wedding decoration in Mauranipur | H1, title, About, areas section, schema |
| 1 | wedding decoration in Jhansi | H1, title, areas section, schema |
| 2 | event decoration Mauranipur / Jhansi | H1, title, meta description |
| 2 | mandap decoration Jhansi / Mauranipur | service card, packages, schema service list |
| 2 | stage decoration for wedding Jhansi | service card, packages, schema |
| 3 | haldi decoration / mehndi decoration Mauranipur | service card, gallery filter, FAQ |
| 3 | birthday decoration Jhansi / Mauranipur | service card, schema |
| 3 | reception stage decoration | service card, packages |
| 4 | anniversary decoration, engagement decoration | service cards, schema |
| 4 | affordable / budget wedding decoration | package copy, FAQ answer, quote note |

Hindi and Hinglish queries ("shaadi decoration Jhansi", "mandap decoration") are likely
a large share of real local demand, but no Hinglish content was added because it could not
be verified as the audience's preference. Treat this as an open opportunity.

## What was implemented on-page

- Title, meta description, canonical, Open Graph and Twitter tags rewritten around
  "wedding & event decoration" plus Mauranipur and Jhansi.
- One `<h1>` carrying the primary service and both locations; `<h2>` per section; `<h3>`
  for services and area cards. No skipped levels.
- `LocalBusiness` + `OfferCatalog` of services + `FAQPage` JSON-LD in `index.html`,
  matching the visible FAQ text word for word. `addressLocality` only — no fabricated
  street address, coordinates, opening hours, price range, ratings or review counts.
- Service-area section (`#areas`) and an FAQ section (`#faq`) added as new sections
  between packages and contact.
- Descriptive `alt` text on every image, describing what the image shows rather than
  repeating keywords or claiming a venue.
- Internal links: header nav, footer navigation (6 links), in-copy links to `#services`,
  `#contact`, and area-specific WhatsApp links.
- `robots.txt` and `sitemap.xml` added under `public/`.

## Remaining requirements (off-page and blocked items)

1. **Replace the stock gallery photos** with real Piyush setups. The current images are
   Unsplash placeholders (see README). Alt text is generic for this reason, and the
   gallery copy deliberately describes styles rather than claiming past events.
2. **Google Business Profile** — the single highest-impact item. Needs verification at the
   real Mauranipur address, primary category "Wedding planner" or "Event decorator",
   service area of Mauranipur + Jhansi, the same phone number, photos, and posts.
3. **NAP consistency** — the phone number and locality must match exactly across GBP,
   WhatsApp Business, Justdial, IndiaMART, Facebook, Instagram and any local directories.
4. **Genuine reviews** — collect them after real events and publish only with permission.
   Nothing on the site or in schema claims ratings today.
5. **Canonical/OG/sitemap URL** — all currently point at
   `https://sahilraiii.github.io/piyush-event-decoration/`. If a custom domain is added,
   update `index.html`, `public/robots.txt` and `public/sitemap.xml` together.
6. **Separate location/service pages** — the site is a single hash-anchored page, so
   `#areas` and `#services` are not separately indexable URLs. Dedicated pages
   (e.g. `/wedding-decoration-jhansi/`) would target location queries better, but only
   build them for genuinely serviceable areas and only with real photos and real content.
   This is an architecture change and was not done.
7. **Search Console** — verify the property, submit `sitemap.xml`, and use the query report
   to confirm or discard the keyword targets above. Without this, none of the above can be
   measured.
8. **Core Web Vitals** — the hero uses a CSS background image, so it cannot be preloaded or
   given `fetchpriority` until it becomes an `<img>`. Worth reviewing after real photos are
   in place.
