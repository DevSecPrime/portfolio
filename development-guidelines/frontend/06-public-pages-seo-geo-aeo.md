# Frontend 06. Public Pages — SEO, GEO & AEO

> **Status:** Standard · **Applies to:** Frontend public pages · **Owner:** Technical lead with marketing owner · **Last reviewed:** 2026-12-16
>
> **Related:** `frontend/01-nextjs-architecture.md`, `frontend/07-accessibility.md`, `engineering/10-performance-and-scalability.md`

## 1. Scope

This document applies to **public, unauthenticated** surfaces such as:

- Marketing and corporate websites.
- Landing pages and campaign pages.
- Product marketing, pricing, blog, docs and legal pages.
- Static or mostly static routes that do not require login.

It does **not** replace full SEO programs or content strategy. Authenticated application areas (dashboards, settings, in-app workflows) SHOULD use `noindex` where appropriate and MUST NOT weaken authorization for crawlability.

**Definitions:**

- **SEO (Search Engine Optimization):** Discoverability and ranking in traditional search (for example Google, Bing).
- **GEO (Generative Engine Optimization):** Clarity and citability for AI-generated answers and summaries that quote or link to your content.
- **AEO (Answer Engine Optimization):** Structured, direct answers for question-style queries, featured snippets, and conversational search.

Public pages SHOULD be designed for all three where the business depends on organic discovery or brand education.

## 2. Rendering and crawlability

- Public marketing content MUST be available in the **initial HTML response** for crawlers and answer engines. Prefer **Server Components** or **static generation** (`generateStaticParams`, build-time static routes) for primary copy, headings and key facts.
- MUST NOT hide essential page meaning behind client-only rendering, login walls, or interactions that crawlers cannot execute.
- Use Next.js **`metadata`** / **`generateMetadata`** per route for title, description, canonical URL, Open Graph and Twitter cards.
- One **canonical URL** per indexable page; avoid duplicate content across query-string variants without canonical rules.
- **Staging and preview** environments MUST NOT be indexed (`noindex` or access control).
- Authenticated routes (`(dashboard)/`, account areas) SHOULD default to **`robots: { index: false }`** unless there is a documented marketing need.

## 3. Technical SEO

Projects with public indexable pages MUST provide:

| Item | Requirement |
|---|---|
| `sitemap.xml` | Include indexable public URLs; keep updated on deploy or via generation |
| `robots.txt` | Allow/disallow intentionally; reference sitemap URL |
| HTTPS | Required in production |
| Status codes | Correct `200` for live pages; `301`/`308` for permanent moves; real `404` for removed pages |
| Mobile | Responsive layout; meet performance budgets (Core Web Vitals) |
| Internal links | Logical navigation; avoid orphan marketing pages |

Additional rules:

- SHOULD use clean, readable URL paths (`/pricing`, not opaque IDs for marketing).
- SHOULD set **`lang`** on `<html>` and **`hreflang`** when multiple locales ship.
- MUST use descriptive **`<title>`** and **meta description** unique per page (not duplicated site-wide).
- SHOULD implement **breadcrumb** navigation and matching structured data where hierarchy matters.
- Images MUST have meaningful **`alt`** text on public pages; use `next/image` or an approved strategy.
- SHOULD avoid thin or duplicate template pages at scale without unique value (programmatic SEO requires explicit review).

## 4. On-page SEO and content structure

- Each indexable page SHOULD have **one clear primary topic** and a single logical **`h1`**.
- Heading order MUST be logical (`h1` → `h2` → `h3`); do not skip levels for styling.
- First screen and opening copy SHOULD state **who it is for**, **what it offers**, and **primary differentiation** in plain language.
- Body copy SHOULD use natural keywords and synonyms; MUST NOT keyword-stuff or hide text.
- Publish **`lastUpdated`** or visible freshness for content that ages (policies, comparisons, benchmarks).
- Legal pages (privacy, terms) MUST be linked from the public footer and kept accurate.

## 5. Structured data (JSON-LD)

Use **Schema.org JSON-LD** in addition to semantic HTML when it truthfully describes the page.

| Page type | Common types |
|---|---|
| Organization / site-wide | `Organization`, `WebSite`, `SearchAction` if site search exists |
| Marketing home | `Organization`, `WebPage` |
| Product / SaaS | `SoftwareApplication` or `Product` where accurate |
| Pricing | `Offer` / nested under product where applicable |
| Blog article | `Article` or `BlogPosting` with `author`, `datePublished`, `dateModified` |
| FAQ section | `FAQPage` |
| How-to content | `HowTo` when steps are real and complete |
| Local business | `LocalBusiness` only when NAP and location are verified |

Rules:

- JSON-LD MUST match **visible on-page content**; MUST NOT mark up false ratings, reviews or offers.
- Validate with [Google Rich Results Test](https://search.google.com/test/rich-results) or equivalent before release for high-traffic templates.
- Prefer one coherent graph per page; avoid conflicting duplicate entities.

## 6. GEO — generative and AI visibility

GEO focuses on making content **easy to interpret, trust and cite** in AI overviews and assistant answers.

- State **entity clarity** early: official product name, company name, category and one-sentence definition.
- Use **factual, quotable sentences** that stand alone (clear subject, verb, outcome).
- Include **specifics** where truthful: versions, regions, pricing model, integrations, limits—not vague marketing fluff alone.
- Provide **author or organization attribution** on articles (`author`, `Organization` schema, author bio).
- Link to **primary sources** (docs, specs, policies) instead of repeating unverifiable claims.
- Keep **terminology consistent** across pages (same product names and feature names).
- MAY publish **`/llms.txt`** (or project-agreed equivalent) summarizing what the site is, canonical docs URLs and contact—optional; not a substitute for good HTML.
- MUST NOT block legitimate search/AI crawlers in `robots.txt` for indexable marketing content unless legal or licensing requires it; document the decision.
- MUST NOT expose private app data, customer names or unreleased features on public pages for “GEO.”

## 7. AEO — answers and question intent

AEO aligns pages with **questions users and answer engines ask**.

- Identify **real questions** (sales, support, search console, sales calls) and map them to pages or sections.
- Use **question-style headings** where natural (`h2`/`h3`); answer in the **first 1–3 sentences** below the heading.
- Add dedicated **FAQ** sections on high-intent pages (pricing, product, security) when answers are stable.
- Use **`FAQPage`** JSON-LD only when FAQ content is visible on the page.
- For how-to content, use numbered steps in HTML and **`HowTo`** schema when steps are complete and safe to follow.
- Tables and comparison lists SHOULD be in HTML (not only images) for extractability.
- Define **glossary** terms once and link to them; reduces ambiguity for search and AI.

## 8. Social and sharing

- Every major public page SHOULD define **Open Graph** (`og:title`, `og:description`, `og:url`, `og:image`) and **Twitter card** metadata.
- OG images SHOULD be branded, readable at small sizes, and sized per platform guidance.
- Shared URLs SHOULD match the **canonical** URL.

## 9. Measurement and ownership

For sites that depend on organic traffic:

- SHOULD connect **Google Search Console** and **Bing Webmaster Tools** (or organization standard).
- SHOULD track organic landing performance in analytics with consent/privacy rules respected.
- SHOULD review query coverage, crawl errors and Core Web Vitals after major launches.
- Content, legal and marketing stakeholders SHOULD own copy accuracy; engineering owns technical implementation and deploy correctness.

Document indexable route list, sitemap ownership and redirect rules in project `docs/`.

## 10. Security and privacy on public pages

- MUST NOT embed secrets, internal API keys or staging endpoints in public pages or metadata.
- Third-party marketing scripts MUST follow **consent** requirements (CMP) where regulations apply.
- Forms on public pages (lead capture, newsletter) MUST use server-side validation, rate limiting and spam controls.
- Personal data collection MUST link to privacy policy and minimize fields.

## 11. Public page review checklist

- [ ] Route is public and intentionally indexable (or `noindex` is deliberate).
- [ ] Primary content is server-rendered or statically generated in HTML.
- [ ] Unique title, description, canonical, OG/Twitter metadata.
- [ ] One `h1`, logical headings, meaningful alt text.
- [ ] `sitemap.xml` and `robots.txt` include or exclude this URL correctly.
- [ ] JSON-LD is accurate and matches visible content.
- [ ] FAQ/how-to/AEO blocks answer real questions concisely.
- [ ] GEO: clear entity definition and quotable facts; no confidential leakage.
- [ ] Core Web Vitals and mobile layout checked.
- [ ] Staging/previews blocked from indexing.
- [ ] Legal/footer links present where required.