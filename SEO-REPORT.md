# Automazio SEO report

**5 December 2026.** Covers automazio.com, stores.automazio.com and the move from awweb.online.

## Summary

- Both sites are technically sound:
  - all 41 pages have a unique title and description, a matching canonical URL, one H1 and structured data that parses without errors;
  - mobile Lighthouse scores 97–100 for performance and 100 for SEO.
- The stores site went from **1 page to 10**.
- The journal went from **0 posts to 9**, each with sources.
- Both sites are now in Google Search Console and Bing Webmaster Tools, with sitemaps submitted.
- New pages were pushed to Google (priority crawl) and to Bing and Yandex (IndexNow).
- Four things are still yours to do. The most urgent is **renewing awweb.online before 14 December**.

---

## 1. What was done

### Brand and structured data
- One Organization entity for Automazio (`https://automazio.com/#organization`). Both sites point to it, so Google and AI tools treat them as one business.
- `sameAs` now lists the new Instagram (@automazio) and LinkedIn (automazio-hq) accounts and the stores site.
- The homepage opens with a plain one-sentence definition of what Automazio is, the sentence AI answers quote.
- Schema by page type:

| Page type | Schema |
|---|---|
| Homepage | Organization |
| Service pages | Service, Breadcrumb |
| Blog index | Blog, Breadcrumb |
| Each post | Article (with cited sources), FAQPage, Breadcrumb |
| Stores homepage | Service, FAQPage |
| Stores feature pages | WebPage, FAQPage, Breadcrumb |
| Stores features index | ItemList |

> FAQ markup no longer produces FAQ rich results in Google for business sites; since 2023 Google shows them only for well-known government and health sites. It is still worth having, because AI tools read it and it organises each page's questions.

Commits: `aa3b63b` (main), `74b2fed` (stores).

### stores.automazio.com: from 1 page to 10
- `/shopify-alternative-pakistan`: PKR cost comparison, the rent slider and the comparison table.
- `/packages`: package cards, what's included, a side-by-side table and how it works. No prices published, as you asked.
- `/features`, plus six feature pages:
  - WhatsApp COD confirmation
  - courier booking (PostEx and Rocket only)
  - profit tracking
  - run your store with AI
  - store app and order alerts
  - Storefront Studio
- Each feature page gives the answer first, has its own visual and FAQ, and uses the homepage's design (painted headlines, the same components).

Commits: `74b2fed`, `66fae8f`.

### Journal: 9 posts
Every post opens with a direct answer, has an "In short" box, FAQs and a source list. Every number links to a source or is marked as an example.

| Post | Targets people asking |
|---|---|
| [What Shopify really costs per month in Pakistan](https://automazio.com/blog/shopify-cost-per-month-pakistan) | Shopify price in PKR |
| [Real profit per COD order](https://automazio.com/blog/real-profit-per-order-cod) | COD profit, returns maths |
| [How to cut COD returns](https://automazio.com/blog/reduce-cod-returns-pakistan) | COD return rate Pakistan |
| [Do I need a website if I sell on Instagram?](https://automazio.com/blog/do-i-need-a-website-if-i-sell-on-instagram) | Instagram sellers |
| [Shopify vs WooCommerce vs a custom store](https://automazio.com/blog/shopify-vs-woocommerce-vs-custom-store-pakistan) | Choosing a platform |
| [Leaving Shopify without losing rankings](https://automazio.com/blog/move-from-shopify-without-losing-seo) | Migrating off Shopify |
| [Meta Pixel and Conversions API set-up](https://automazio.com/blog/meta-pixel-conversions-api-setup) | Meta ads tracking |
| [Getting your business on Google Maps in Pakistan](https://automazio.com/blog/get-business-on-google-maps-pakistan) | Google Business Profile |
| [.pk or .com domain](https://automazio.com/blog/pk-vs-com-domain-pakistan) | Domain choice (PKNIC Rs 2,100/yr) |

Commits: `b4354f8`, `32e6bca`, `ecc5f5b`, `d899100`.

### Internal links
- Each post links to related posts and to a stores page.
- The main site's service pages (website design, e-commerce, digital marketing, automation) now show three related posts each.
- The stores Shopify, packages, features and feature pages now link to the matching posts on automazio.com.

Commits: `ecc5f5b`, `f04b026`.

### Crawling and indexing
- **Sitemaps:**
  - automazio.com: 31 URLs.
  - stores.automazio.com: 10 URLs.
  - Both are linked from robots.txt.
- **Google Search Console:** a domain property for automazio.com, which covers the stores subdomain. Both sitemaps are submitted.
  - **Change of Address** from awweb.online to automazio.com was filed.
- **Bing Webmaster Tools:** imported from Search Console (automazio.com and awweb.online). Both sitemaps are submitted; Bing read 26 URLs from the main one straight away. Bing also feeds ChatGPT search.
- **IndexNow:** each site has a key file. All 41 URLs were sent, and both requests were accepted (HTTP 202). This tells Bing, Yandex, Seznam and Naver at once.
- **Requested indexing in Google (priority crawl queue), 8 pages:**
  - /shopify-alternative-pakistan
  - /packages
  - /features
  - the 5 newest posts
- **llms.txt** on both sites: a plain list of what Automazio is and its key pages, for AI crawlers.

### Off-site
- Google Business Profile "Automazio", Lahore, created on the bakarwebservices Google account. **Not verified yet**, and no phone number yet (see section 3).

---

## 2. Measured results

### PageSpeed (Lighthouse, mobile, 5 Dec 2026)

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| automazio.com | 97 | 91 | 100 | 100 | 1.3 s | 0 |
| stores.automazio.com | 100 | 92 | 100 | 100 | 1.0 s | 0.028 |

Small open items Lighthouse flagged:
- images could be served about 400 KB smaller;
- a few colour-contrast and heading-order notes.

None of these block ranking.

### Page checks (all 41 sitemap URLs, run after the last deploy)
- All 41 return 200.
- Titles and descriptions: none missing, no duplicates.
- Every canonical URL matches its page.
- Every page has exactly one H1.
- Unknown URLs return a real 404.

### Schema
- Every JSON-LD block on all 41 pages parses without errors.

| Type | Blocks |
|---|---|
| BreadcrumbList | 39 |
| FAQPage | 17 |
| Article | 10 |
| CreativeWork | 9 |
| Service | 7 |
| WebPage | 6 |
| Organization | 1 |
| Blog | 1 |
| ItemList | 1 |

- Parsing is not the same as a pass in Google's Rich Results Test. That test has not been run.

### Sources in the posts
- All 21 source links open the right page.
- Shopify Help blocks automated checks; its link is the one Google search returns.

### Redirects

| From | Result |
|---|---|
| http://automazio.com | 308 → https://automazio.com (1 hop) |
| www.automazio.com | 308 → automazio.com (1 hop) |
| http://stores.automazio.com | → https (1 hop) |
| www.awweb.online | 308 → automazio.com (1 hop) |
| **awweb.online** | **307 → www.awweb.online → automazio.com (2 hops)** ⚠ |

The awweb.online chain still works and keeps deep paths (for example `/services/e-commerce`). But its first hop is a *temporary* 307, so it is not the clean permanent redirect Google prefers. The fix is in Vercel (see section 3).

---

## 3. Needs you (Umar)

1. **Renew awweb.online at Hostinger before 14 Dec 2026, for at least 1 year (2 is better).** If it expires:
   - every old link and Google result for awweb.online dies;
   - the Change of Address stops working.
   Google says to keep redirects at least 180 days.
2. **Verify the Google Business Profile** once the new business number is live, and add that number. Until then it won't show on Maps.
3. **The new business number.** When it exists, it must change everywhere at once: both sites, the schema, GBP and all listings. Tell me and I'll do the site side.
4. **Vercel, project `awwebservices`** (on the bakarwebservices login):
   - set awweb.online to redirect **permanently (308)** straight to automazio.com;
   - remove the 307 to www.
   It's about 2 minutes; I can do it if you open the dashboard on that login.

Also needed from you, when you can:
- **The Automazio Facebook page URL.** The schema still points to facebook.com/awwebservices.
- **Real numbers from Vortex, Attireburg and other clients** (orders per day, return rate, hours saved) for case-study openers.
- **Your OK** before I:
  - sign Automazio up on directories: Clutch, GoodFirms, DesignRush, Bing Places, UrduPoint, Crunchbase. Best done after the new number exists, so every listing matches.
  - ask clients for a "Built by Automazio" footer link (their sites, their OK).
  - publish any Automazio price, for example a "website cost in Lahore" post.

---

## 4. Ongoing (monthly)

- **Search Console:**
  - check Pages for new 404s or "Discovered – not indexed";
  - check Performance for which queries bring clicks;
  - request indexing for new posts (about 10 a day allowed).
- **Bing:** check that both sitemaps stay "Success".
- **AI check:** ask these in ChatGPT, Perplexity and Gemini and note whether Automazio appears:
  - "Shopify alternative in Pakistan"
  - "who builds online stores for COD brands in Pakistan"
  - "best web design agency in Lahore"
  - "Automazio reviews"
- **Journal:** 2–4 new sourced posts a month. Next candidates:
  - the courier comparison (PostEx vs Leopards vs TCS vs Trax), once current published rates are found;
  - a Vortex case study (needs your numbers);
  - Roman-Urdu FAQ blocks on top pages.
- **Reviews:** ask each happy client for a Google review that names the service and city.

**What to expect:** new pages usually get indexed within days to a few weeks. Rankings for a new brand build over 3–6 months. Perplexity picks up new content in days; ChatGPT and Gemini take weeks to months.

---

## Update: 6 December 2026

- **awweb.online is not being renewed** (Umar's decision). It expires on 14 Dec 2026. Old awweb.online links and results stop working then; automazio.com is unaffected. Umar has moved almost all his own links to automazio.com. The Vercel redirect fix is no longer needed.
- **"Website by Automazio" footer credits are live**, each linking to https://automazio.com with the brand name as the link text. Checked in the browser:
  - Vortex
  - Attireburg
  - ZN Interiors
  - Swanah
  - Gull Flowers
  - Ventura Auto
  - **Not yet on CSS Kro**: its footer has no credit.
- **AI visibility baseline** is recorded in `AI-VISIBILITY-LOG.md`:
  - Automazio appears in none of the 9 general answers.
  - ChatGPT recognises the brand.
  - Gemini confuses it with "Automatio".
  - Re-run on 6 Jan 2027.
