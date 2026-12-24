export interface ProjectSolutionItem {
  heading: string;
  text: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  client: string | null;
  status: string;
  liveUrl: string | null;
  tag: string | null;
  heroImage: string;
  screenshots: string[];
  builtWith: string[];
  location: string | null;
  body: {
    problem: string;
    solution: ProjectSolutionItem[];
    result: string;
    before: string | null;
    after: string | null;
  };
  updatedAt: string;
}

export const projects: ProjectItem[] = [
  {
    slug: "vortex-rings",
    title: "Vortex Rings - Real-Time COD Profit Engine",
    metaDescription: "Custom order-to-profit system for a Pakistani COD wearable tech brand with automated PostEx sync and real-time P&L tracking.",
    category: "Order & Profit Engine · PostEx API",
    client: "Vortex Rings (Wearable Tech)",
    status: "Live System",
    liveUrl: "https://www.vortexwearables.com",
    tag: null,
    heroImage: "/images/project-4.jpeg",
    screenshots: [
      "/images/vortexwearables/vortex-rings-profit-engine.webp",
      "/images/vortexwearables/vortex-rings-postex-sync.webp",
      "/images/vortexwearables/vortex-rings-admin-portal.webp"
    ],
    builtWith: ["PostEx Courier Auto-Sync", "Real-Time P&L Tracking", "0-Spreadsheet Operations", "COD Return Mitigation"],
    location: "Pakistan (COD E-Commerce)",
    body: {
      problem: "Vortex Rings sells wearable tech across Pakistan on a cash-on-delivery model. Before this system, order tracking, shipping costs, and profit calculations lived in disconnected spreadsheets, with no way to know true daily profitability without hours of manual reconciliation.",
      solution: [
        {
          heading: "Unified Admin Portal",
          text: "Every order, whether placed through the storefront or handled manually, lives in one system. Built with a custom admin layer on PostgreSQL with role-based access control."
        },
        {
          heading: "PostEx Auto Sync Bridge",
          text: "An automated bridge pulls fulfillment cost data directly from PostEx and syncs it against each order, replacing manual courier-portal checks. Runs as a scheduled sync job, decoupled from PostEx's own data model."
        },
        {
          heading: "Real-Time P&L Engine",
          text: "Profit and loss updates as orders move through the pipeline, accounting for product cost, shipping, and returns automatically, including COD-specific realities like return rates and partial fulfillment."
        },
        {
          heading: "Manual Off-System Sale Entry",
          text: "A manual entry flow folds P2P and off-platform deals into the same inventory and accounting system, with a shippedViaPostex flag to keep courier-shipped and manually-shipped orders distinct."
        }
      ],
      result: "Vortex Rings went from reconciling profit once a month to seeing it update in real time, with shipping costs, returns, and manual sales all accounted for in one place.",
      before: "3+ Hours Daily Spreadsheet Reconciliation",
      after: "Real-Time Automated P&L Engine"
    },
    updatedAt: "2026-08-01"
  },
  {
    slug: "attireburg",
    title: "Attireburg - Fully Owned E-Commerce Platform",
    metaDescription: "Custom e-commerce platform for a German apparel brand built with zero platform fees and full infrastructure ownership.",
    category: "E-Commerce · Custom Infrastructure",
    client: "Attireburg (German Apparel)",
    status: "Live Platform",
    liveUrl: "https://www.attireburg.de",
    tag: null,
    heroImage: "/images/project-3.jpeg",
    screenshots: [
      "/images/work/attireburg-desktop.webp",
      "/images/attireburg/attireburg-storefront-home.webp",
      "/images/attireburg/attireburg-product-details.webp",
      "/images/attireburg/attireburg-checkout-experience.webp"
    ],
    builtWith: ["Zero Platform Fees", "100% Owned Storefront", "Native PayPal Checkout", "German & EU Compliance"],
    location: "Germany & EU",
    body: {
      problem: "The owner of Attireburg did not want a simple Shopify store. They wanted a store of their own, built around the way the brand already handles its stock and orders, without platform fees and with full ownership of the code and the data.",
      solution: [
        {
          heading: "Fully Custom Storefront",
          text: "A complete e-commerce frontend and backend built from the ground up rather than assembled from a platform's theme system."
        },
        {
          heading: "An Admin Built Around Their Workflow",
          text: "Shoppers see a normal clothing store: pick a hoodie or T-shirt, a colour and a size, and buy. Behind it, the admin follows the brand's own way of keeping stock and preparing orders. Each order arrives with the exact item, colour and size the customer chose, so the team only has to prepare it and ship it."
        },
        {
          heading: "Direct Infrastructure Ownership",
          text: "Every piece of infrastructure (database, code repository, hosting) is handed directly to the client. No dependency on a third-party platform, no recurring platform fees."
        },
        {
          heading: "Native Payment Processing",
          text: "Card payments through PayPal Hosted Fields are built directly into checkout rather than redirecting customers off-site, with Google OAuth layered onto custom authentication for account access."
        },
        {
          heading: "Security-Hardened",
          text: "Full OWASP Top 10 audit completed, closing IDOR vulnerabilities and unauthenticated routes discovered during review."
        }
      ],
      result: "Attireburg runs on a store it fully owns, with no platform fees. The website handles the ordering, stock and payment side, and the team does the hands-on work of preparing and shipping each order.",
      before: "Platform Rent & Third-Party Fees",
      after: "100% Owned Infrastructure & $0 Platform Rent"
    },
    updatedAt: "2026-12-24"
  },
  {
    slug: "css-kro",
    title: "CSS Kro - AI-Powered Exam Prep Platform",
    metaDescription: "Centralized CSS exam prep platform for Pakistani aspirants with a 24-year past papers archive and instant AI essay scoring.",
    category: "EdTech · AI Evaluation",
    client: "CSS Kro (EdTech)",
    status: "Live Platform",
    liveUrl: null,
    tag: null,
    heroImage: "/images/project-2.jpeg",
    screenshots: [
      "/images/css-kro/css-kro-past-papers.webp",
      "/images/css-kro/css-kro-dashboard.webp",
      "/images/css-kro/css-kro-essay-checker.webp",
      "/images/css-kro/css-kro-evaluation-report.webp",
      "/images/css-kro/css-kro-study-resources.webp"
    ],
    builtWith: ["Instant AI Essay Marking", "24-Yr Past Paper Archive", "Automated Daily Current Affairs", "Exam-Grade Scoring"],
    location: "Pakistan",
    body: {
      problem: "CSS Kro is a startup for people preparing for Pakistan's CSS exam. Its founders saw that everything an aspirant needs was scattered: past papers in one place, newspapers in another, study material and essay feedback somewhere else. They wanted all of it under one umbrella.",
      solution: [
        {
          heading: "Curated Daily Newspaper Summaries",
          text: "Daily summaries pulled from major papers (Dawn, The News, Express Tribune) give students exam-relevant current affairs content without reading multiple full papers."
        },
        {
          heading: "Past Papers Archive",
          text: "A searchable archive of past CSS papers going back to 2000, with subject and year filtering, replacing scattered PDFs and forum posts."
        },
        {
          heading: "AI Essay Checker",
          text: "Students submit essays and receive a score out of 100 with structural, examiner-style feedback, scored against exam-specific structural criteria rather than generic writing feedback."
        }
      ],
      result: "Aspirants now have one place for past papers, study resources, daily newspaper summaries and essay feedback, instead of piecing them together from newspapers, forums and scattered PDFs.",
      before: "Scattered Forums & Delayed Human Marking",
      after: "Centralized Hub & Instant Examiner AI Feedback"
    },
    updatedAt: "2026-12-24"
  },
  {
    slug: "zn-interiors",
    title: "ZN Interiors - Website, Social Page & BOQ Engine",
    metaDescription: "Website, social page and an AI-assisted bill of quantities engine for ZN Interiors, an interior design and construction studio in Islamabad.",
    category: "Interior Design · Website & AI Automation",
    client: "ZN Interiors (formerly ZN Enterprises)",
    status: "Live Website + Internal Tool",
    liveUrl: "https://zninteriors.com",
    tag: null,
    heroImage: "/images/work/zninteriors-desktop.webp",
    screenshots: [
      "/images/work/zninteriors-desktop.webp",
      "/images/zn-enterprises/zn-enterprises-intake-wizard.webp",
      "/images/zn-enterprises/zn-enterprises-boq-matrix.webp"
    ],
    builtWith: ["zninteriors.com Website", "Social Page & Content", "AI BOQ Generation", "Multi-Step Client Intake Wizard"],
    location: "Islamabad, Pakistan",
    body: {
      problem: "ZN Interiors (then ZN Enterprises) needed two things: a public face that shows built rooms instead of stock photos, and a faster way to produce bills of quantities. Itemising materials, quantities and costs by hand for every project was slow and varied from person to person.",
      solution: [
        {
          heading: "zninteriors.com and the Social Page",
          text: "A website built around their own finished rooms: built work, a before/after drag of the same room, 3D design views, on-site clips and a four-step process, with WhatsApp and call buttons always in reach on phones. The social page and its content were made to match."
        },
        {
          heading: "AI-Powered BOQ Generation",
          text: "The system generates structured bills of quantities using AI vision extraction from room specifications, cutting down time needed to produce accurate estimates."
        },
        {
          heading: "Client Requirements Intake",
          text: "A structured multi-step intake wizard captures space requirements, material tiers, and specifications up front, feeding directly into the estimation process."
        },
        {
          heading: "Material Catalog & Pricing Engine",
          text: "A centralized matrix for interior materials, unit pricing, and labor estimates with dynamic volume scaling, ensuring consistency across all generated proposals."
        }
      ],
      result: "A live site that sells with real built work, and a faster, more consistent path from client requirements to a usable bill of quantities.",
      before: "Days Spent Building Manual BOQ Spreadsheets",
      after: "Instant AI-Generated Itemized Cost Estimates"
    },
    updatedAt: "2026-12-02"
  },
  {
    slug: "hybrid-one-estimating",
    title: "Hybrid One Estimating - Construction Estimating App",
    metaDescription: "An estimating system for a Houston builder: finds leads, reads plan sets, checks quantities, prices Good/Better/Best and drafts the proposal.",
    category: "Construction · Automation App",
    client: "Hybrid One Construction (Houston, Texas)",
    status: "Live Internal App",
    liveUrl: null,
    tag: null,
    heroImage: "/images/hybrid-one/est-takeoff.webp",
    screenshots: [
      "/images/hybrid-one/est-takeoff.webp",
      "/images/hybrid-one/est-estimate.webp",
      "/images/hybrid-one/est-proposal.webp",
      "/images/hybrid-one/est-leads.webp"
    ],
    builtWith: ["Plan Sets Read & Sorted", "Measured Takeoffs", "Good / Better / Best Pricing", "Owner-Approved Proposals"],
    location: "Houston, Texas, USA",
    body: {
      problem: "Estimating at a construction company lives in plan PDFs, spreadsheets and one person's head. Every bid meant reading the drawing set, measuring by hand, pricing trade by trade and rebuilding the proposal, and only the owner could sign it off.",
      solution: [
        {
          heading: "From Lead to Project",
          text: "The app finds new jobs in public permit filings, applies the owner's own rules, ranks what is left and looks up who to call. A lead the owner approves becomes a project with one number from first call to signed bid."
        },
        {
          heading: "Plans Read and Measured",
          text: "Uploaded drawing sets are sorted by trade and sheet. On vector sheets, lengths and areas are read straight from the lines in the file at the printed scale. Claude helps only on scanned sheets, and what it returns is a suggestion for a person to check."
        },
        {
          heading: "No Estimate Until Every Quantity Is Verified",
          text: "Pricing comes from a locked price book and rate sets, in Good, Better and Best. A missing price shows as 'Not configured' instead of being guessed, and the final estimate stays blocked until every quantity is checked."
        },
        {
          heading: "Proposals the Owner Approves",
          text: "Proposals, vendor requests and labour scopes come out as PDFs on the company letterhead, stamped DRAFT until the owner approves. Emails are saved as drafts, never sent by the app, and every change is written to an audit log."
        }
      ],
      result: "One app takes a job from permit filing to approved proposal, with every number traceable to a sheet, a price and a person. It also works on a phone, so leads can be called and jobs checked from the field.",
      before: "Plans, Spreadsheets & Re-typed Proposals",
      after: "One Checked Path from Lead to Proposal"
    },
    updatedAt: "2026-12-02"
  },
  {
    slug: "hybrid-one-operations",
    title: "Hybrid One Operations - Company Operations App",
    metaDescription: "One phone-first app that runs a construction company: chats, tasks, approvals, money, projects, documents, people and procurement, with an AI assistant on top.",
    category: "Construction · Operations App",
    client: "Hybrid One Construction (Houston, Texas)",
    status: "Live Internal App",
    liveUrl: null,
    tag: null,
    heroImage: "/images/hybrid-one/ops-trio.webp",
    screenshots: [
      "/images/hybrid-one/ops-trio.webp",
      "/images/hybrid-one/ops-projects.webp",
      "/images/hybrid-one/ops-money.webp",
      "/images/hybrid-one/ops-chats.webp",
      "/images/hybrid-one/ops-procurement.webp"
    ],
    builtWith: ["Chats & Approvals", "Money & QuickBooks View", "Projects & Procurement", "Built-in AI Assistant"],
    location: "Houston, Texas, USA",
    body: {
      problem: "The company ran on WhatsApp threads, email, spreadsheets and the owner's memory. Approvals waited in chats, money lived in separate tools, and nobody had one place to see what needed doing today.",
      solution: [
        {
          heading: "Today and Command Center",
          text: "The owner opens the app to what needs them: approvals with Approve, Decline, Hold and Ask buttons, work status, risks and what happened in the last 24 hours."
        },
        {
          heading: "Chats, Tasks and People",
          text: "Company chats, groups, calls and meetings in one place. A request can be handed to the right person, project lead or department head as a task, and the sender hears back when it is done or late."
        },
        {
          heading: "Money, Projects and Procurement",
          text: "Cash flow, receivables, payables, loans, P&L and the QuickBooks view, each figure marked reported or estimated. Projects show contract, paid and due; procurement covers invoices, quotes, orders and vendors."
        },
        {
          heading: "An AI Assistant That Knows the Company",
          text: "Ask it 'what needs my approval today?' or tell it what happened, and it answers from the company's own records."
        }
      ],
      result: "One phone-first app for running the whole company: messages, decisions, money and projects in the same place, set up together with the company's Google Drive.",
      before: "Chats, Email, Spreadsheets & Memory",
      after: "One App for the Whole Company"
    },
    updatedAt: "2026-12-02"
  },
  {
    slug: "ventura-auto",
    title: "Ventura Auto - Local Service Business Concept Site",
    metaDescription: "A concept website design for a local auto repair shop, featuring AI-generated animation sequences, service booking flow, and mobile-optimized design.",
    category: "Local Business · Service Booking",
    client: null,
    status: "Concept Project",
    liveUrl: "https://ventura-auto.netlify.app",
    tag: "Concept Project",
    heroImage: "/images/project-7.jpeg",
    screenshots: [
      "/images/ventura-autoshop/ventura-auto-hero.webp",
      "/images/ventura-autoshop/ventura-auto-services.webp",
      "/images/ventura-autoshop/ventura-auto-booking.webp",
      "/images/ventura-autoshop/ventura-auto-contact.webp"
    ],
    builtWith: ["Online Appointment Booking", "AI Frame Animation Visuals", "Google Local SEO Optimized", "Mobile Booking Flow"],
    location: null,
    body: {
      problem: "We built this demo for a prospect in the US who wanted a website for a car repair business. The aim was to show how someone searching for a repair could see the services and book a visit online.",
      solution: [
        {
          heading: "Custom Frame-Sequence Animation",
          text: "AI-generated hero animations optimized for WebP for a 92% size reduction versus raw video, keeping load times fast."
        },
        {
          heading: "Scroll-Stitched Services Page",
          text: "An animated services page with a mobile static-carousel fallback, covering 8 distinct service categories with individual sub-pages."
        },
        {
          heading: "Booking Flow",
          text: "An online appointment scheduling form with vehicle details, service selection, and preferred time slot, designed to convert a Google search into a booked appointment."
        }
      ],
      result: "A working demo of a repair shop website with its services and an online booking form. It is a concept, not a live client site.",
      before: null,
      after: null
    },
    updatedAt: "2026-12-24"
  },
  {
    slug: "swanah",
    title: "SWANAH - Owned Luxury Fashion Storefront Concept",
    metaDescription: "A concept luxury fashion e-commerce storefront demonstrating a fully owned checkout flow with zero platform subscription fees.",
    category: "E-Commerce · Fashion",
    client: null,
    status: "Concept Project",
    liveUrl: "https://swannah.netlify.app",
    tag: "Concept Project",
    heroImage: "/images/project-6.jpeg",
    screenshots: [
      "/images/swannah-clothing/swannah-clothing-editorial.webp",
      "/images/swannah-clothing/swannah-clothing-collection.webp",
      "/images/swannah-clothing/swannah-clothing-checkout.webp"
    ],
    builtWith: ["Zero Monthly Subscription", "Editorial Lookbook Layout", "Owned Checkout Flow", "Custom Fit & Size Guide"],
    location: null,
    body: {
      problem: "Fashion brands often default to Shopify and accept recurring platform fees and limited design control as the cost of doing business online.",
      solution: [
        {
          heading: "Full Storefront Build",
          text: "Shop, lookbook, cart, and checkout flow built from scratch rather than themed on a platform, including a size guide and returns flow."
        },
        {
          heading: "Editorial-Grade Presentation",
          text: "A lookbook and product presentation designed around luxury fashion visual standards, showing the design range possible outside a templated storefront."
        },
        {
          heading: "Owned Checkout Architecture",
          text: "A checkout flow built to demonstrate what a zero-monthly-subscription, fully owned alternative to Shopify actually looks like end to end."
        }
      ],
      result: "A concept build showing the same 'own your platform' architecture used in the Attireburg project, applied to a luxury fashion context.",
      before: null,
      after: null
    },
    updatedAt: "2026-08-01"
  },
  {
    slug: "gull-flowers",
    title: "Gull Flowers - Luxury Local Florist Concept Site",
    metaDescription: "A concept e-commerce website for a luxury florist, featuring curated collections, occasion-based ordering, and a bespoke consultation flow.",
    category: "Local Business · E-Commerce",
    client: null,
    status: "Concept Project",
    liveUrl: "https://gul-flowers.netlify.app",
    tag: "Concept Project",
    heroImage: "/images/project-5.jpeg",
    screenshots: [
      "/images/gull-flowers/gull-flowers-collections.webp",
      "/images/gull-flowers/gull-flowers-concierge.webp",
      "/images/gull-flowers/gull-flowers-ordering.webp"
    ],
    builtWith: ["Occasion-Based E-Commerce", "Bespoke Concierge Ordering", "Curated Premium Collections", "Local Florist Booking"],
    location: null,
    body: {
      problem: "We built this demo for a prospect in Karachi who wanted to sell flowers online. The aim was to show what a premium flower shop could look like, instead of a generic template.",
      solution: [
        {
          heading: "Curated Collection Structure",
          text: "Signature and occasion-based collections (weddings, celebrations, corporate) each with their own pricing tier and presentation."
        },
        {
          heading: "Bespoke Consultation Flow",
          text: "A concierge-style booking path alongside standard ordering, reflecting how premium local businesses often mix self-serve and white-glove service."
        },
        {
          heading: "Occasion-Based Navigation",
          text: "Structured browsing by occasion (birthdays, anniversaries, weddings, sympathy) rather than just by product type, matching how customers actually search for flowers."
        }
      ],
      result: "A demo flower store that customers can browse by occasion, with a consultation option for bigger orders. It is a concept, not a live client site.",
      before: null,
      after: null
    },
    updatedAt: "2026-12-24"
  }
];
