export interface ServiceItem {
  slug: string;
  title: string;
  /** Short name for menus and lists. */
  short: string;
  /** One line for the services list. */
  oneLine: string;
  metaDescription: string;
  primaryKeyword: string;
  longTailKeywords: string[];
  heading: string;
  intro: string;
  whatWeHandle: string[];
  whyItMatters: string;
  cta?: string;
  /** Search title: keyword + benefit (layout adds "| Automazio"). */
  seoTitle: string;
  /** Question + two-line answer for the "what we handle" block. */
  includedQ: string;
  includedA: string;
  /** Question + two-line answer for the "why it matters" block. */
  whyQ: string;
  whyA: string;
  /** Questions people ask before hiring us; answers stay two lines and factual. */
  faqs: { q: string; a: string }[];
  updatedAt: string;
}

export const services: ServiceItem[] = [
  {
    slug: "website-design",
    short: "Websites",
    oneLine: "Fast, custom sites for businesses that only have a Facebook page today.",
    title: "Custom Website Design & Development",
    metaDescription: "Custom-built, fast-loading websites for local businesses and growing brands. If you have a Facebook page but no website, this is where you start.",
    primaryKeyword: "custom website design",
    longTailKeywords: [
      "business website development",
      "Next.js website developer",
      "website for local business no online presence"
    ],
    heading: "Need a custom website that customers can actually find on Google?",
    intro: "We design and build custom websites for businesses in Pakistan and abroad that only have a Facebook or Instagram page today. Each site is designed around your business, loads fast on phones, has a contact or booking form built in, and is set up for Google search from day one. You own the code, the domain and the hosting, not us.",
    whatWeHandle: [
      "Custom design built around your business, not a recycled template",
      "Mobile-first, fast-loading pages (most visitors are on their phone, and slow sites lose them before they read anything)",
      "Built on modern infrastructure (Next.js, Node.js) rather than page builders that slow down as content grows",
      "Booking, quote, or contact forms built directly into the site so visitors can act immediately",
      "SEO structure from day one, so the site is actually findable, not just online"
    ],
    whyItMatters: "A website isn't a formality, it's usually the first real interaction a potential customer has with a business before they call or visit. A slow, generic, or missing website costs more in lost customers than most businesses realize.",
        seoTitle: "Custom Website Design in Lahore: fast sites Google can find",
    includedQ: "What does our custom website design include?",
    includedA: "A design made for your business, fast mobile pages, forms people can act on, and the SEO structure Google needs, all handed over to you.",
    whyQ: "Why does a business need its own website?",
    whyA: "Because it is usually the first place a customer checks before calling or visiting. A slow, generic or missing site sends them to a competitor.",
    faqs: [
      { q: "Do you use templates or page builders?", a: "No. Every site is designed for the business and built in code (Next.js), so it stays fast as you add pages instead of slowing down like most page-builder sites." },
      { q: "Will I own the website?", a: "Yes. The domain, the code and the hosting accounts are in your name, and we hand over all the logins when the site is finished." },
      { q: "Is SEO included?", a: "The foundations are: page titles and descriptions, structured data, a sitemap, fast loading, and set-up in Google Search Console, so Google can find and understand every page." },
      { q: "What have you built?", a: "Recent sites include ZN Interiors, an interior design studio in Islamabad, and CSS Kro, an exam-prep platform. Both are in our case studies." },
      { q: "How much does a website cost?", a: "It depends on the pages and features you need. Tell us about your business and we quote after a short call." },
    ],
updatedAt: "2026-12-10"
  },
  {
    slug: "business-automation",
    short: "Automation",
    oneLine: "Business apps, estimating tools and order systems that update themselves, so the spreadsheet can retire.",
    title: "Business Automation & Workflow Systems",
    metaDescription: "Custom workflow automation replacing manual spreadsheets and disconnected tools with real-time systems for order tracking, reporting, and operations.",
    primaryKeyword: "business workflow automation",
    longTailKeywords: [
      "custom business automation solutions",
      "automate order management system",
      "real-time profit and loss dashboard",
      "automated invoice and shipping sync"
    ],
    heading: "Can business workflow automation replace your spreadsheets?",
    intro: "Yes, for most of the work you now do by hand. We build custom business automation: order-to-profit systems, estimating tools, admin dashboards and automatic reports that pull data from the tools you already use, such as your courier, accounts and CRM. Numbers update on their own, so nobody re-types them every day and the owner always sees one correct, up-to-date figure.",
    whatWeHandle: [
      "Order-to-profit systems that calculate margins automatically as orders move through your pipeline",
      "Courier and shipping cost syncing, pulled directly from provider APIs instead of manual entry",
      "Custom admin dashboards that give a single source of truth across sales, inventory, and fulfillment",
      "Workflow automation between your existing tools (CRM, accounting, communication platforms)",
      "Automated reporting so daily or weekly numbers are ready without someone compiling them by hand"
    ],
    whyItMatters: "Off-the-shelf automation tools solve generic problems. Most real businesses have workflows specific enough that a generic tool needs constant workarounds. We build automation around how your business actually operates, not around a template that assumes you're identical to every other client.",
        seoTitle: "Business Workflow Automation: live systems, not spreadsheets",
    includedQ: "What can business workflow automation take off your hands?",
    includedA: "Profit tracking as orders move, courier cost syncing, one dashboard for sales and stock, links between your existing tools, and reports that build themselves.",
    whyQ: "Why build custom automation instead of using an off-the-shelf tool?",
    whyA: "Because real businesses have workflows specific enough that generic tools need constant workarounds. We build around how you actually operate.",
    faqs: [
      { q: "What kind of systems have you built?", a: "A real-time COD profit engine connected to the PostEx API for Vortex Rings, and a construction estimating app and an operations app for Hybrid One in Houston, Texas." },
      { q: "Do I have to change the tools I already use?", a: "Usually not. We connect the tools you have, such as your courier, accounting or CRM, so data moves between them instead of being copied by hand." },
      { q: "Who owns the system?", a: "You do. The code, the database and the hosting are handed over to you, so you are not locked to us." },
      { q: "How do you price automation work?", a: "By scope: what the system needs to do and which tools it connects. We quote after a short call about your workflow." },
    ],
updatedAt: "2026-12-10"
  },
  {
    slug: "e-commerce",
    short: "Online stores",
    oneLine: "Your own store with WhatsApp COD confirmation, courier booking and profit built in.",
    title: "Custom E-Commerce Development",
    metaDescription: "Custom e-commerce platforms built for Pakistani COD brands and international stores. Own your infrastructure instead of renting it through Shopify.",
    primaryKeyword: "custom e-commerce development",
    longTailKeywords: [
      "COD e-commerce website development",
      "cash on delivery website development Pakistan",
      "PostEx courier integration developer",
      "custom e-commerce platform vs Shopify",
      "own your e-commerce platform no monthly fees"
    ],
    heading: "Why rent your online store when you can own a custom e-commerce site?",
    intro: "We build custom e-commerce stores that you own outright, from the code and database to the hosting, so there is no monthly platform fee. For Pakistani cash-on-delivery brands, WhatsApp order confirmation, PostEx and Rocket courier booking and profit after returns are built in. We also build stores for international brands, with card payments such as Stripe or PayPal and checkout built for their market.",
    whatWeHandle: [
      "Custom storefront design and checkout flow, built for your market rather than a generic theme",
      "Payment integration: PayPal, Stripe, local gateways, or cash-on-delivery workflows",
      "Courier booking with PostEx and Rocket, with delivery costs synced automatically",
      "Admin dashboards for inventory, orders, and staff access, built around how your team actually works",
      "Real-time profit and loss tracking instead of monthly spreadsheet reconciliation",
      "Full infrastructure handoff: database, repository, and hosting access are yours, not locked to us"
    ],
    whyItMatters: "A platform like Shopify charges every month for as long as you sell and limits what you can customize. For COD brands specifically, most platforms weren't built with cash-on-delivery, return rates, or courier reconciliation in mind, so businesses end up bolting on spreadsheets anyway. We build the courier sync and profit tracking into the system from day one.",
        seoTitle: "Custom E-commerce in Pakistan: own your store, no monthly fee",
    includedQ: "What does a custom e-commerce store from us include?",
    includedA: "Your own storefront and checkout, payments or COD, courier booking, an admin for orders and stock, live profit tracking, and full ownership of everything.",
    whyQ: "Why own your store instead of renting Shopify?",
    whyA: "Because a rented platform bills you every month for as long as you sell, and most were not built for COD, returns or Pakistani couriers.",
    faqs: [
      { q: "Which couriers are connected?", a: "PostEx and Rocket. Orders are booked from the store admin, and delivery costs are pulled in automatically so profit is calculated after courier charges." },
      { q: "How do WhatsApp order confirmations work?", a: "Every COD order gets an automatic WhatsApp message asking the customer to confirm or cancel. The answer shows next to the order, so you only ship confirmed ones." },
      { q: "Can you move my store off Shopify?", a: "Yes. We move your products and set up redirects from your old Shopify links so you keep your Google rankings. Our guide explains the steps." },
      { q: "Which stores have you built?", a: "Vortex Rings, a Pakistani COD brand with a real-time profit engine, and Attireburg, a fully owned store selling in Germany and the EU." },
      { q: "How much does a store cost?", a: "Our ready store packages have one-time prices listed on stores.automazio.com. Fully custom builds are quoted after a short call." },
    ],
updatedAt: "2026-12-10"
  },
  {
    slug: "digital-marketing",
    short: "Meta ads",
    oneLine: "Click-to-WhatsApp campaigns, with the funnel after the click built properly.",
    title: "Digital Marketing & Meta Ads Management",
    metaDescription: "Meta ads management and lead funnels for local and D2C businesses, including WhatsApp qualification flows and AI-generated ad creative.",
    primaryKeyword: "Meta ads management",
    longTailKeywords: [
      "Facebook ads agency",
      "WhatsApp lead funnel setup",
      "Meta ads for interior design business",
      "lead generation for local business"
    ],
    heading: "Are your Meta ads bringing customers, or just clicks?",
    intro: "Our Meta ads management covers the whole path from ad to customer, not only the campaign. We set up Facebook and Instagram campaigns, the landing page or click-to-WhatsApp flow behind them, lead qualification templates, and Meta Pixel and Conversions API tracking, so every rupee of ad spend can be traced to a lead or an order and the funnel does not break after the click.",
    whatWeHandle: [
      "Meta (Facebook and Instagram) ad campaign setup and management",
      "WhatsApp-based lead qualification templates so inbound interest gets sorted automatically",
      "AI-generated video walkthroughs and ad creative for product or project showcases",
      "Landing pages built specifically to convert ad traffic, not a generic homepage",
      "Pixel and conversion tracking set up correctly from the start, so ad spend decisions are based on real data"
    ],
    whyItMatters: "A lot of ad spend gets wasted because the funnel breaks somewhere after the click, no clear next step, no fast follow-up, no qualification. We build the ad and everything after it as one connected system.",
        seoTitle: "Meta Ads Management in Lahore: ads with a working funnel",
    includedQ: "What does our Meta ads management include?",
    includedA: "Campaign set-up and management, WhatsApp lead qualification, ad creative, landing pages built for ad traffic, and correct Pixel and conversion tracking.",
    whyQ: "Why do so many ad budgets go to waste?",
    whyA: "Because the funnel breaks after the click: no clear next step, slow follow-up, no qualification. We build the ad and everything after it as one system.",
    faqs: [
      { q: "Do you run click-to-WhatsApp ads?", a: "Yes. Many Pakistani customers prefer to message before buying, so we often send ads to WhatsApp with a short qualification flow that sorts serious leads first." },
      { q: "Do you set up the Meta Pixel and Conversions API?", a: "Yes, both, with matching event IDs so Meta does not count an order twice. For COD stores we report a purchase only after the order is confirmed." },
      { q: "Can I see which ads bring orders?", a: "Yes. With the Pixel and Conversions API in place, Meta Events Manager shows which campaigns produce leads or orders, so budget moves to the ones that work." },
      { q: "Do you make the ad creative?", a: "Yes, including AI-generated video walkthroughs and product showcases, alongside your own photos and footage." },
    ],
updatedAt: "2026-12-10"
  },
  {
    slug: "virtual-assistance",
    short: "Virtual assistance",
    oneLine: "Inbox, scheduling and admin support, handled steadily every week.",
    title: "Virtual Assistance & Admin Support",
    metaDescription: "Remote admin and operations support for growing businesses, covering email management, scheduling, data entry, and day-to-day coordination.",
    primaryKeyword: "virtual assistant services",
    longTailKeywords: [
      "business admin support outsourcing",
      "email and calendar management outsourcing",
      "remote admin support for small business"
    ],
    heading: "How many hours a week could a virtual assistant give back to you?",
    intro: "Our virtual assistant services take the recurring admin off a founder’s desk: email and calendar management, customer-service inbox triage, data entry, social media scheduling and project follow-ups. The support runs steadily every week rather than in occasional bursts, so the hours you spend on coordination and chasing replies today go back into the work that actually grows your business, week after week.",
    whatWeHandle: [
      "Email and calendar management",
      "Customer service support and inbox triage",
      "Data entry and record organization",
      "Social media scheduling and basic management",
      "Project coordination and follow-up so things don't fall through the cracks"
    ],
    whyItMatters: "Admin work is necessary but rarely the best use of a founder's time. Offloading it consistently, rather than in occasional bursts, is what actually gives that time back.",
    cta: "Get in touch to discuss ongoing support",
        seoTitle: "Virtual Assistant Services: weekly admin support for founders",
    includedQ: "What can our virtual assistant services handle?",
    includedA: "Email and calendar, customer-service inbox triage, data entry and records, social media scheduling, and following up on projects so nothing slips.",
    whyQ: "Why hand admin work to a virtual assistant?",
    whyA: "Because admin is necessary but rarely the best use of a founder’s time, and steady weekly support is what actually gives that time back.",
    faqs: [
      { q: "Is the support ongoing or one-off?", a: "Ongoing. Virtual assistance works best as steady weekly support, so the same work is handled every week without you having to restart it." },
      { q: "Can you work in our existing tools?", a: "Yes. We work inside the email, calendar, CRM and project tools you already use." },
      { q: "Can admin work also be automated?", a: "Often, yes. Repetitive tasks can move into our business automation service, so the assistant focuses on work that needs a person." },
    ],
updatedAt: "2026-12-10"
  }
];
