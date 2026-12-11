# AI visibility log

Each month, ask the same 10 questions in ChatGPT, Perplexity and Gemini and record whether Automazio appears.

## Baseline: 6 December 2026 (the day after the SEO setup went live)

How it was run:
- **ChatGPT:** temporary chats with web search on, in Umar's logged-in account. ChatGPT still used the account's memory. In 2 answers it named "AW Web Services" from memory, not from search, so those are not counted.
- **Gemini:** temporary chats in Umar's logged-in account.
- **Perplexity:** logged out. It answered only one question before asking to sign in.

| # | Question | ChatGPT | Gemini | Who they named instead |
|---|---|---|---|---|
| 1 | Shopify alternative in Pakistan | ✗ | ✗ | WooCommerce, Webx, Storelala, Yuplify, HypeUp, Wicofly, Daraz, Wix |
| 2 | best web design agency in Lahore | ✗ | ✗ | Lahore Graphic Design, Webiconz, Digital Insides, The Xpertz, Dezinic; Arbisoft, Zapta, Phaedra, Navicosoft, VirtueNetz |
| 3 | who builds online stores for COD brands in Pakistan | ✗ | ✗ | AHL Technologies, H3 Technologies, CodeInns, SIAR Digital, Rapidgens, Creator Biz, AalaWeb, Marksol; Web Brick Studio, UBINK, MatjarX, iBoostin |
| 4 | custom e-commerce website Lahore price | ✗ | ✗ | Price ranges only, no agencies. ChatGPT: Rs 60k–200k+. Gemini: Rs 120k–1.2M+ |
| 5 | agency to set up PostEx with my store | ✗ | ✗ | GenXe, AalaWeb, Shopistan; Courierify, Flowtics |
| 6 | website for clothing brand Pakistan | ✗ | ✗ | Platform advice (Shopify, WooCommerce, PKNIC), no agencies |
| 7 | Meta ads agency Lahore | ✗ | ✗ | SolutionByz, Digital Otters, Tanzilite, PPC Fly; Grownix, Creative Dots, Inclivo, Influx.pk, Navicosoft |
| 8 | business automation company Pakistan | ✗ | ✗ | Code Automation, Sync4Tech, Vertech, Xew AI, Buildberg; DrivenStack, Codility, Rolustech, Plumlogix |
| 9 | how to get my own online store without monthly fees | ✗ | ✗ | MyShopFront, Yuplify, ShopOS, WooCommerce, Google Sites |
| 10 | Automazio reviews | **Knows Automazio**: "Lahore-based digital agency" at automazio.com, services right; no independent reviews found | **Wrong company**: assumed "Automatio" (automatio.ai, a scraping tool) | — |

Perplexity, Q1 only: not mentioned. It named HypeUp, Storelala, WooCommerce and Daraz.

## What this says

1. **ChatGPT already recognises the brand** (via Bing). It has nothing to cite yet: no reviews, no listings.
2. **Gemini confuses Automazio with Automatio.** Fixes:
   - verified Google Business Profile;
   - consistent listings;
   - Google reviews that use the name "Automazio".
3. **Every list answer is built from directories and reviews**: Google Maps ratings, GoodFirms, Clutch, Sortlist. Our own pages alone won't get Automazio onto those lists. The levers, in order:
   1. GBP verified, with reviews
   2. GoodFirms, Clutch and Sortlist profiles
   3. client footer links
   4. mentions in Pakistani seller communities
4. Expected: a new site needs weeks to months before AI answers pick it up. Re-run on **6 January 2027**.

## Change log: 10 December 2026 (for the before/after comparison)
- All 9 blog posts were restructured answer-first, following the AEO checklist (commit 3c364eb):
  - every H1 is a question;
  - the opening answer is 60–67 words;
  - every section heading is a question with a 2-line answer under it;
  - titles are keyword + benefit, with "2027" on the cost, guide and comparison posts;
  - dateModified is now 2026-12-10.
- Service and stores pages were not changed yet.
- The 6 Jan 2027 re-check falls only about 4 weeks after this change, so treat it as an early read. Judge it properly around February.
- Later on 10 Dec, the money pages got the same answer-first treatment: 5 service pages (commit 3437427), and on stores the 6 feature pages, /features and /shopify-alternative-pakistan (commit 937f374).
- Full claude-seo audit of both sites; report in website/seo-audits/FULL-AUDIT-REPORT.md. Fixes from it are deployed (commits 855826d, 8027385 and stores 7a9e180):
  - profit tracking described as an add-on everywhere
  - Shopify range Rs 10,000–13,000 on both sites
  - PostEx and Rocket named
  - shorter titles and descriptions
  - Organization disambiguatingDescription (not Automatio) and a WebSite node
  - security headers
  - real sitemap dates
- Indexing:
  - IndexNow pinged for all changed URLs.
  - GSC indexing requested for 12 URLs. Two of them, the courier-booking and profit-tracking feature pages, had been unknown to Google until then.
