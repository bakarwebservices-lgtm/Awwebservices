# Automazio SEO + AEO plan (5 Dec 2026)

Covers **automazio.com** (agency) and **stores.automazio.com** (the store product).
Sources:
- a live audit of both sites today
- the Vortex SEO checklist (`3-Not-ours/vortex/Vortex-Rings2/vortex-seo-checklist.md`) and the older awweb.online audit
- the Search Console reel you sent (instagram.com/p/Dgf9y5BByAd)
- 70 Reddit threads and 407 comments from the last year (r/SEO, r/localseo, r/aeo, r/Entrepreneur, r/smallbusiness, r/seogrowth, r/webdev)

---

## Where things stand

**Already good (the Vortex lessons are already in the code):**
- One `SITE_URL` per site, clean canonicals, sitemap, robots.txt.
- Server-rendered JSON-LD (Organization, Service, BreadcrumbList, CreativeWork; FAQPage on stores).
- Unique titles and descriptions on every page.
- No `loading.tsx`, so the full text is in the raw HTML. That matters because AI crawlers don't run JavaScript.
- ChatGPT's and Perplexity's crawlers get a 200. Nothing is blocked.
- The old awweb.online URLs redirect to the same path on automazio.com.

**What's holding it back:**

| # | Problem | Why it matters |
|---|---|---|
| 1 | **Google doesn't know "Automazio" yet.** A search for "Automazio Lahore" returns "Automate Pakistan", ZH Automations and automation jobs. We aren't in the results. | For a 4-day-old brand, AI answers and Google lean on *other* sites describing you. Right now there are almost none. |
| 2 | **The Organization schema still points to the old brand.** `sameAs` is facebook.com/awwebservices and instagram.com/awwebservices. LinkedIn is missing, and there's no `@id` tying both sites together. | Search engines and AI connect a brand's site, socials and listings through this. |
| 3 | **The blog has 0 posts.** | Nothing exists to answer the long questions people actually type or ask AI. |
| 4 | **The stores site is 1 URL.** The sitemap has only the homepage. | No page can rank for "Shopify alternative Pakistan", "PostEx store integration", "Shopify monthly cost in PKR" and so on. One page can rank for very few queries. |
| 5 | **awweb.online takes 2 hops**: 307 to www.awweb.online, then 308 to automazio.com. | The first hop is a *temporary* redirect. It should be one permanent hop. |
| 6 | **The phone number in the schema is about to change** (new business number). | Every listing must show the same name, address and phone, or Google and AI lose trust in the details. |

---

## What people who got results actually did (Reddit, 2026)

The recurring answers from people with real data, not tool vendors:

1. **Answer-first content wins citations.**
   - One study ran 540 checks across 61 sites. Pages with direct answers ("X is Y") were cited about 2x more. Explicit definitions added about 33%, and linking to credible sources about 65%.
   - Schema and headings are a baseline everyone already has. They aren't what earns citations.
2. **Most AI mentions come from other sites, not yours.**
   - That means directories, "best X in [city]" lists, Reddit threads and reviews.
   - Method: ask ChatGPT and Perplexity your buyer questions, note which sites they cite, then get listed on *those* sites.
3. **The same name, URL, category and description on every listing**, linked through `sameAs`, helped new brands get picked up. One person said it took about 5 months.
4. **Plain HTML pricing tables and comparison pages get pulled into ChatGPT answers** far more than marketing paragraphs.
   - Perplexity leans more on "best of" lists.
   - Perplexity picks things up within days; ChatGPT takes weeks to months.
5. **ChatGPT search leans on Bing.** Get indexed in Bing Webmaster Tools as well as Google.
6. **Local businesses:** the Google Business Profile, its categories, real reviews that mention the service and the city, and one strong page per service.
   - Several people warned that thin, templated city pages backfire.
7. **llms.txt:** no AI company has confirmed it reads it, and one controlled test found no lift. It takes 10 minutes, so it's optional and not a priority.
8. **Measure it simply.**
   - Pick a fixed set of 10 buyer questions and ask them in ChatGPT, Perplexity and Gemini once a month. Record whether Automazio appears and which sites are cited.
   - Also check 2 competitors as a baseline: if everyone moves at once, the engine changed, not your work.
9. **The Search Console trick from your reel** (use it once there's data, at least 1–2 months):
   - Performance → last 16 months → filter Query → Custom (regex) `^(?:\S+\s+){7,}\S+$`, which shows searches of 8+ words.
   - Sort by impressions. Find questions with high impressions and under 1% CTR.
   - Put that question word for word as a heading on the page that already ranks, and answer it in the first two sentences.
   - Do this first for pages sitting in positions 8–15.

---

## The plan

### P1: this week (mostly code I can do)
- [ ] **Fix the Organization schema on both sites.**
  - `sameAs` → instagram.com/automazio, the Automazio Facebook page, linkedin.com/company/automazio-hq.
  - Add one shared `@id` (`https://automazio.com/#organization`) and point the stores site's provider at it.
  - Add `areaServed`, `knowsAbout`, and `foundingDate` if you want it.
- [ ] **One-hop redirect for awweb.online.** In Vercel, point both awweb.online and www.awweb.online straight to automazio.com with a permanent redirect. (You or I click this in Vercel's domain settings.)
- [ ] **Google Search Console + Bing Webmaster Tools** for automazio.com and stores.automazio.com, with sitemaps submitted. Bing can import straight from Search Console in one click.
- [ ] **Google Business Profile: "Automazio", Lahore.**
  - Categories: Website designer (primary), plus E-commerce service, Internet marketing service, Software company. Check the top 3 competitors on Maps for more.
  - Fill in the services list, photos and description.
  - Wait for the new business number before you verify it.
- [ ] **Answer-first homepage line.**
  - The first sentence a crawler reads should define the business plainly, e.g. "Automazio is a Lahore studio that builds custom websites, online stores, Meta ad funnels and business automation, owned by the client with no monthly platform fees."
  - Do the same on stores: "Automazio Stores builds your own online store for Pakistani COD brands, with courier booking and real profit tracking, for a one-time price instead of Shopify's monthly rent."

### P2: next 2–4 weeks (content: where rankings and citations come from)
- [ ] **Stores site: move from 1 page to about 8 real pages**, each answer-first with real PKR numbers:
  - `/pricing`: packages as a plain HTML table, plus Offer schema with PKR prices.
  - `/shopify-vs-own-store-pakistan`: an honest comparison with a 12-month cost table in PKR (Shopify plan + apps + transaction fees vs one-time price).
  - `/features/courier-booking`: PostEx, Leopards, TCS, Trax; what's automatic.
  - `/features/cod-confirmation`: cutting fake COD orders and returns.
  - `/features/profit-dashboard`: real profit after courier, ads and returns.
  - 2–3 niche pages only where you have real proof, e.g. clothing brands, wearables (the Vortex proof), home décor. No thin city pages.
- [ ] **First 10 blog posts on automazio.com**, each targeting a long question Pakistani sellers really ask. Each one answers in its first 2 sentences, gives real numbers and links a credible source. Starting list:
  1. How much does Shopify really cost per month in Pakistan (in PKR)?
  2. PostEx vs Leopards vs Trax vs TCS for COD brands: charges, payout times, returns
  3. How to cut COD return rates in Pakistan
  4. Do I need a website if I already sell on Instagram/Facebook?
  5. How much does a custom website cost in Lahore in 2026?
  6. Shopify vs WooCommerce vs a custom store for a Pakistani brand
  7. How to track real profit per order for a COD business
  8. What a Meta lead-funnel setup includes (and what it costs)
  9. How to move from Shopify to your own store without losing SEO
  10. A Vortex Rings case study write-up: the problem, the numbers, what was built
  - A Roman-Urdu FAQ block on the most-asked pages is worth testing, since your Urdu content outperforms English on Instagram.
- [ ] **Case studies with numbers.** Each `/work/*` page should open with the result in one sentence (orders per day, hours saved, return rate) before the story.

### P3: ongoing (off-site: the biggest lever for a new brand)
- [ ] **Listings with the same name, URL, phone and one-line description everywhere:**
  - Clutch, GoodFirms, DesignRush, LinkedIn company page, Crunchbase, Bing Places.
  - Pakistani directories such as UrduPoint Business Directory (it ranks #1 for "automation Lahore") and Rozee/Pakistan business listings.
  - Then add each listing URL to `sameAs`.
- [ ] **Client footer credits**: "Built by Automazio" with a link on Vortex, Attireburg, ZN Interiors, CSS Kro and the stores you build.
- [ ] **Reviews**: ask each past client for a Google review that names the service and city, e.g. "custom online store, Lahore". Reply to each one naturally, mentioning the service.
- [ ] **Community presence**:
  - Pakistani seller Facebook groups and Reddit (r/PakistaniEntrepreneurs, r/pakistan business threads).
  - Give honest answers and mention Automazio by name, without links.
  - Comment on threads that already rank on Google page 1, rather than starting new ones.
- [ ] **Monthly AI check**: ask these 10 questions in ChatGPT, Perplexity and Gemini and log the results in a sheet:
  - "best web design agency in Lahore"
  - "Shopify alternative in Pakistan"
  - "who builds online stores for COD brands in Pakistan"
  - "custom e-commerce website Lahore price"
  - "agency to set up PostEx with my store"
  - "website for clothing brand Pakistan"
  - "Meta ads agency Lahore"
  - "business automation company Pakistan"
  - "how to get my own online store without monthly fees"
  - "Automazio reviews"

---

## Needs Umar
- Is there a Google Business Profile or Search Console property yet for automazio.com? If so, which Google account owns it?
- The exact Automazio Facebook page URL, for the schema.
- The new business number, once it's live. It goes on both sites, the schema, GBP, all listings and the ads at once.
- Real result numbers from Vortex, Attireburg and others, for the case-study openers and the comparison tables.
