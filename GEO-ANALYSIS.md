# GEO analysis: automazio.com blog (10 December 2026)

This report comes from the claude-seo skill `seo-geo` (v2.7.1). It was run on https://automazio.com/blog/shopify-cost-per-month-pakistan after the answer-first rewrite of all 9 posts. The other 8 posts use the same template and the same structure.

## GEO readiness score: 77/100

This is the skill's own checklist score. It is not a prediction of how often AI tools will cite the page.

| Area | Weight | Score | Why |
|---|---|---|---|
| Citability | 25 | 22 | There is a 60–70 word answer under the H1 and a 2-line answer under every heading. The facts are specific and dated: Shopify prices viewed from Pakistan on 5 Dec 2026, and rupee figures. Sources are listed. |
| Structure | 20 | 19 | Headings run cleanly from H1 to H2 to H3. All H1s and H2s are questions. The posts use tables, lists, an FAQ and an "In short" box. |
| Multi-modal | 15 | 5 | There are no images, charts or calculators in the posts, only tables. The rent calculator is on the homepage, not in the posts. |
| Authority and brand | 20 | 12 | Published and updated dates are shown and are in the schema. Sources are cited. The author is the organisation, with no named person. There are almost no off-site mentions yet: no reviews, directories, Reddit or YouTube. |
| Technical | 20 | 19 | The pages are rendered on the server, so content is in the raw HTML. Every AI crawler checked gets a 200. robots.txt allows all and only blocks /api/. |

## How each AI system can reach the posts

**Search citation** (whether the system can quote the page in its answers):
- Googlebot (Google Search, AI Overviews, AI Mode): allowed, 200
- OAI-SearchBot (ChatGPT Search): allowed, 200
- Claude-SearchBot (Claude search): allowed, 200
- PerplexityBot: allowed, 200

**Model training** (a separate question from search):
- GPTBot: allowed, 200
- ClaudeBot: allowed, 200
- Google-Extended: robots.txt has no rule for it, so it is allowed by default.

## llms.txt
- Present on both sites.
- Google says llms.txt carries no weight for Search, so it gets no score here.

## Schema
- Article, with datePublished 2026-12-05 and dateModified 2026-12-10
- FAQPage
- BreadcrumbList
- The author is an Organization (`#organization`). There is no Person author.

## Live visibility
- Not re-run today. The baseline is in `AI-VISIBILITY-LOG.md`, dated 6 Dec 2026: 0 of 9 general answers mentioned Automazio.
- A scheduled re-check runs on 6 Jan 2027. That is about 4 weeks after this change, so it is an early read only.

## Top 5 changes, by expected impact
1. **Off-site mentions (biggest lever).** The skill cites Ahrefs' study of 75,000 brands: brand mentions correlated about 3x more strongly with AI visibility than backlinks. That is a correlation, not proof of cause. The steps are client Google reviews, directory listings (Clutch, GoodFirms, Bing Places) and some YouTube or Reddit presence. All of these need Umar.
2. **Original data from our own work.** One real number per post, from Automazio stores: Vortex return rate before and after COD confirmation, delivery times or order volume. This is the "unique fact" item in Reel 2, and it needs Umar's numbers.
3. **A named author.** Add a Person author with a short bio and a LinkedIn link. This is Umar's call, because posts are currently signed "Automazio" on purpose.
4. **One visual per post.** A simple chart or diagram, for example the monthly cost bars on the Shopify post or the profit flow on the COD post, built in code with no stock images.
5. **Apply the same pattern to the money pages.** That means the 5 service pages, /shopify-alternative-pakistan and the 6 stores feature pages. This is step 2 of the plan.

## What changed on 10 Dec 2026 (for before/after comparison)
- **Titles:** keyword + benefit. "2027" was added only to the cost, guide and comparison posts.
- **H1:** a question with the keyword in it, on all 9 posts.
- **Opening answer:** 60–67 words on every post.
- **Headings:** every section heading is a question, with a 2-line answer (16–31 words) directly under it.
- **Dates:** an `updated` date now drives dateModified, and an "Updated" line shows on the page.
