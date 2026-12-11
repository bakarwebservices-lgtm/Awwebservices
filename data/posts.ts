/**
 * Blog posts (automazio.com/blog/<slug>).
 * Rules: the first sentence of `answer` must stand on its own (Google snippets and AI answers quote it);
 * every number is either sourced in `sources` or clearly labelled as an example. Never claim a courier
 * integration other than PostEx and Rocket.
 */

export interface PostTable { caption: string; head: string[]; rows: string[][]; note?: string }
export interface PostSection { h: string; /** Two-line direct answer shown right under the heading (AI/snippet friendly). */ short?: string; p?: string[]; list?: string[]; table?: PostTable; after?: string[] }

export interface Post {
  slug: string;
  title: string;
  h1: string;
  /** Part of h1 that gets the painted highlight; must appear in h1 exactly. */
  paint: string;
  metaDescription: string;
  answer: string;
  topic: string;
  date: string;
  /** Last substantive edit (ISO date); used for dateModified. */
  updated?: string;
  readMins: number;
  inShort: string[];
  sections: PostSection[];
  faqs: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  next: { label: string; href: string };
}

export const posts: Post[] = [
  {
    slug: 'online-business-tax-pakistan',
    title: 'Tax on online business in Pakistan: what sellers pay (2027)',
    h1: 'What tax does an online seller pay in Pakistan?',
    paint: 'online seller pay',
    metaDescription:
      'Couriers withhold 2% income tax on COD orders, 1% applies to digital payments, and non-filers pay double. What the FBR rules mean for a small online store.',
    answer:
      'For tax year 2027, couriers withhold 2% income tax from cash-on-delivery sales, and banks or gateways withhold 1% from digital payments. If you are not on the FBR’s Active Taxpayers List, both rates double. For sellers with turnover up to Rs 200 million, this is normally the final income tax on those sales. Sales tax can also be withheld on taxable goods.',
    topic: 'Tax',
    date: '2026-12-11',
    updated: '2026-12-11',
    readMins: 6,
    inShort: [
      'COD orders: 2% income tax, taken by the courier before it pays you. 4% if you are not an active taxpayer.',
      'Card, wallet and bank payments: 1%, taken by the bank or gateway. 2% if you are not an active taxpayer.',
      'The tax is on the sale amount, not on your profit.',
      'Couriers and marketplaces are barred from serving sellers who are not registered with the FBR.',
      'This is general information, not tax advice. Check your own case with a tax adviser.',
    ],
    sections: [
      {
        h: 'How much tax is taken from each order?',
        short: 'It depends on how the customer pays. Cash on delivery is taxed at twice the rate of a digital payment, and non-filers pay twice the filer rate.',
        table: {
          caption: 'Income tax withheld on online sales, tax year 2027',
          head: ['Payment', 'Filer', 'Non-filer', 'Taken by'],
          rows: [
            ['Cash on delivery', '2%', '4%', 'The courier'],
            ['Card, wallet or bank', '1%', '2%', 'The bank or gateway'],
          ],
          note: 'Section 153(2A), from the FBR Withholding Income Tax Rate Card updated to 30 June 2026. The rate applies to the gross amount. Filer means you are on the Active Taxpayers List.',
        },
        after: [
          'On a Rs 3,000 cash-on-delivery order, 2% is Rs 60. The FBR says the gap between the two rates is deliberate: it wants more people to pay digitally.',
        ],
      },
      {
        h: 'Is that the only income tax I pay on those sales?',
        short: 'Usually yes, if your turnover is Rs 200 million a year or less. Above that, the tax withheld is adjusted against your normal income tax.',
        p: [
          'The FBR describes the tax collected under this scheme as a final tax on income from local e-commerce. The Finance Act 2026 changed this for bigger sellers: above Rs 200 million turnover in a tax year, it becomes adjustable.',
          'Sellers up to Rs 200 million can choose the normal tax regime instead when they file their return, starting with tax year 2027. That can be worth asking an adviser about if your margins are thin, because the final tax is charged on sales even in a month when you lose money.',
        ],
      },
      {
        h: 'Do I have to charge sales tax too?',
        short: 'If your goods are taxable, the courier or gateway can withhold sales tax as well. For most small retailers, that is treated as the final sales tax on the sale.',
        p: [
          'Sales tax is separate from income tax. Since the Finance Act 2025, couriers and payment intermediaries also withhold sales tax on digitally ordered taxable goods. The FBR’s 2026 user manual caps the amount at 2% of the gross value of supplies.',
          'The FBR’s sales tax circular says this is a final discharge for cottage industry and for retailers who are not Tier-1, and that they cannot claim input tax against it. Everyone else is taxed under the standard regime and adjusts it in their return. Some goods are exempt, so check yours.',
        ],
      },
      {
        h: 'Do I need an NTN to sell online?',
        short: 'Yes. The FBR says every seller must register for income tax, and couriers and marketplaces are barred from serving sellers who have not.',
        list: [
          'Register with the FBR through its IRIS portal and get a National Tax Number (NTN).',
          'File your yearly income tax return, so you appear on the Active Taxpayers List and pay the lower rates.',
          'Give your NTN to your courier and payment gateway, so the tax they deposit is recorded in your name.',
          'Keep the statements from your courier. They show what was withheld.',
        ],
      },
      {
        h: 'How does this change my profit?',
        short: 'Treat it as a cost on every delivered order. On thin margins, 2% to 4% of the selling price can be a large share of what you keep.',
        p: [
          'In the example from our COD profit calculator, a delivered Rs 3,000 order makes Rs 1,020. Take off Rs 60 of income tax and it makes Rs 960. A seller who is not on the Active Taxpayers List loses Rs 120 instead. If sales tax is withheld on your goods too, that comes off as well: up to another Rs 60 on this order.',
          'Getting on the list halves the rate, with nothing else about your business changing.',
        ],
      },
    ],
    faqs: [
      { q: 'Who pays the 2% tax on COD orders?', a: 'You, the seller. The courier holds it back from the cash it collected and deposits it with the FBR in your name.' },
      { q: 'Do I pay tax on returned orders?', a: 'The courier withholds tax when it pays you for cash it collected. A parcel that comes back has no cash collected, so there should be nothing to withhold from. Check your courier statement to be sure.' },
      { q: 'Does this apply if I sell only on Instagram?', a: 'The FBR’s rules cover sellers on online marketplaces and websites, and its circular makes couriers handling cash on delivery responsible for collecting the tax. If you ship by courier, expect to be asked for your NTN.' },
      { q: 'Are export sales taxed the same way?', a: 'No. Export proceeds taxed under sections 154 and 154A fall outside this scheme.' },
    ],
    sources: [
      { label: 'FBR: Withholding Income Tax Rate Card, tax year 2027 (PDF)', url: 'https://download1.fbr.gov.pk/Docs/202681113864992WithholdingTaxRatesCard2027.pdf' },
      { label: 'FBR: Income Tax Circular No. 01 of 2025-26, e-commerce regime (PDF)', url: 'https://download1.fbr.gov.pk/Docs/2025841183918948CircularNo01of2025-26IncomeTax.pdf' },
      { label: 'FBR: Income Tax Circular No. 02 of 2026-27, section 6A changes (PDF)', url: 'https://download1.fbr.gov.pk/Docs/202698139527880CircularNo.2of2026-27.pdf' },
      { label: 'FBR: Sales Tax Circular No. 02 of 2025-26 (PDF)', url: 'https://download1.fbr.gov.pk/Docs/202584118361586CircularNO02of2025-26SalesTax%26FederalExcise.pdf' },
      { label: 'FBR/PRAL: user manual, sales tax withheld on digitally ordered goods (PDF)', url: 'https://download1.fbr.gov.pk/Docs/202621112287954WHTPAYMENT&CLAIMONDIGITALLYORDEREDGOODS.pdf' },
    ],
    next: { label: 'Work out your real profit per COD order', href: '/blog/cod-profit-calculator' },
  },
  {
    slug: 'ecommerce-website-cost-pakistan',
    title: 'Ecommerce website cost in Pakistan: what you pay for (2027)',
    h1: 'How much does an ecommerce website cost in Pakistan?',
    paint: 'cost in Pakistan',
    metaDescription:
      'An online store has a build cost, a yearly domain and, on some platforms, a monthly fee. Compare Shopify, WooCommerce and a custom store over two years.',
    answer:
      'An ecommerce website in Pakistan has three costs: the build, the domain and whatever you pay every month to keep it running. A .pk domain costs Rs 2,100 a year. Shopify with the apps a cash-on-delivery store needs runs about Rs 10,000–13,000 a month. A store you own costs more at the start but has no monthly platform fee, so compare two-year totals.',
    topic: 'E-commerce costs',
    date: '2026-12-11',
    updated: '2026-12-11',
    readMins: 5,
    inShort: [
      'Three costs: the build (once), the domain (yearly), the platform and apps (monthly).',
      '.pk domain: Rs 2,100 a year from PKNIC, paid two years at a time.',
      'Shopify with COD apps: about Rs 10,000–13,000 a month, or Rs 2.4–3.1 lakh over two years.',
      'Online payment gateways take a cut of each sale on top.',
      'Ask for the two-year total in writing before you choose.',
    ],
    sections: [
      {
        h: 'What are you actually paying for?',
        short: 'A one-time build, a yearly domain, and running costs. Most surprises come from the running costs, because a quote usually shows only the build.',
        list: [
          'Build: design, set-up, adding products and testing the checkout. Paid once, or your own time if you do it yourself.',
          'Domain: your web address. A .pk costs Rs 2,100 a year from PKNIC, charged two years at a time.',
          'Platform or hosting: Shopify is a monthly fee in dollars. WooCommerce and custom stores need hosting.',
          'Apps or plugins: order confirmation, courier booking and reviews, if they are not already built in.',
          'Payment fees: a gateway charges a percentage of each online payment. Cash on delivery has courier charges instead.',
        ],
      },
      {
        h: 'Which costs less: Shopify, WooCommerce or a custom store?',
        short: 'Shopify costs least to start and most to keep. A custom store is the reverse. WooCommerce sits between, if someone can maintain it.',
        table: {
          caption: 'Where the money goes on each route',
          head: ['', 'Shopify', 'WooCommerce', 'Custom store'],
          rows: [
            ['To start', 'Low: you can set it up yourself', 'Medium: theme and set-up work', 'Highest: designed and built for you'],
            ['Every month', 'About Rs 10,000–13,000 for a typical COD store', 'Hosting, plus any paid plugins', 'No platform fee; hosting depends on the set-up'],
            ['Two years of monthly fees', 'About Rs 2.4–3.1 lakh', 'Depends on your host and plugins', 'No platform fee'],
            ['Who fixes problems', 'Shopify, but not your apps or theme edits', 'You or your developer', 'Whoever built it'],
          ],
          note: 'Shopify range from our breakdown of Shopify’s December 2026 prices in Pakistan. It moves with the dollar rate.',
        },
      },
      {
        h: 'Why do quotes vary so much?',
        short: 'Because “ecommerce website” can mean a ready-made theme with your logo or a store designed page by page. Ask what is included before comparing prices.',
        p: [
          'Two quotes for “an online store” can differ many times over and both be honest. The gap is usually in design, how many products are uploaded for you, whether order confirmation and courier booking work, and how long fixes are covered.',
        ],
      },
      {
        h: 'What should you ask before paying for a website?',
        short: 'Ask who owns it, what it costs each month, and what happens if you leave. The answers matter more than the build price.',
        list: [
          'Is the domain registered in my name, with my own login?',
          'Do I own the code and the customer data, and when?',
          'What will I pay every month and every year after launch?',
          'Are COD confirmation and courier booking included, or extra apps?',
          'How long are fixes covered, and what does a change cost after that?',
          'Can I see a live store you built and try its checkout?',
        ],
      },
      {
        h: 'What is the cheapest way to start?',
        short: 'Sell on Instagram until orders come in steadily. Then get a store, because that is when lost messages start to cost more than a website.',
        p: [
          'If you are still testing what sells, spend on product photos and stock first. If you already get steady orders, compare one month of platform fees with one month of profit. Our stores page lists what each Automazio package includes.',
        ],
      },
    ],
    faqs: [
      { q: 'Can I make an online store for free in Pakistan?', a: 'Nearly. WooCommerce is free software, but you still need hosting and a domain. An Instagram page is free, but you take every order by hand.' },
      { q: 'Is a one-time website really free of monthly costs?', a: 'There is no platform fee, but you still renew the domain and may pay for hosting or a care plan. Ask for those in writing.' },
      { q: 'How long does it take to build an online store?', a: 'From a couple of days on a ready design to a few weeks for a fully custom one. Product photos and descriptions are often what delay it.' },
    ],
    sources: [
      { label: 'PKNIC: .pk domain pricing', url: 'https://pknic.net.pk/' },
      { label: 'Shopify pricing page', url: 'https://www.shopify.com/pricing' },
      { label: 'WooCommerce (official site)', url: 'https://woocommerce.com/' },
    ],
    next: { label: 'See what each store package includes', href: 'https://stores.automazio.com/packages' },
  },
  {
    slug: 'accept-online-payments-website-pakistan',
    title: 'How to accept online payments in Pakistan: website guide (2027)',
    h1: 'How do you accept online payments on your website in Pakistan?',
    paint: 'accept online payments',
    metaDescription:
      'Three ways to get paid online in Pakistan: bank transfer, a payment gateway, or part advance and part COD. What each costs and which to add first.',
    answer:
      'There are three practical ways to take online payments in Pakistan: a bank transfer you check by hand, a payment gateway that takes cards at checkout, or a small advance with the rest paid on delivery. Gateways charge per payment: Safepay lists 2.9% plus Rs 30, before tax, for domestic cards. Most stores should keep cash on delivery and add these beside it.',
    topic: 'E-commerce payments',
    date: '2026-12-11',
    updated: '2026-12-11',
    readMins: 5,
    inShort: [
      'Bank transfer: easiest to start, but someone has to match every payment to an order.',
      'Gateway: cards at checkout, confirmed automatically, for a fee on each payment.',
      'Advance plus COD: useful for expensive or made-to-order items.',
      'Safepay’s published card fee is 2.9% + Rs 30 domestic and 3.2% + Rs 30 international, before tax.',
      'Income tax withheld on digital payments is half the COD rate.',
    ],
    sections: [
      {
        h: 'Which payment methods can a Pakistani website offer?',
        short: 'Cash on delivery, bank transfer, a payment gateway, or an advance with the balance on delivery. You can offer more than one at checkout.',
        table: {
          caption: 'Payment methods for a Pakistani online store',
          head: ['Method', 'What you do', 'What it costs', 'Good for'],
          rows: [
            ['Cash on delivery', 'Confirm the order, then ship', 'Courier charges and returned parcels', 'Most first-time customers'],
            ['Bank transfer', 'Check your account, then ship', 'Staff time; ask your bank about fees', 'Small stores, repeat customers'],
            ['Payment gateway', 'Nothing: the order is marked paid', 'A fee on each payment', 'Regular orders, buyers abroad'],
            ['Advance + COD', 'Collect part first, rest at the door', 'Transfer or gateway cost on the advance', 'Costly or custom-made items'],
          ],
        },
      },
      {
        h: 'What does a payment gateway charge?',
        short: 'Usually a percentage plus a fixed amount per payment, and tax on that fee. Safepay publishes 2.9% + Rs 30 for domestic cards.',
        p: [
          'Safepay’s help centre, updated in January 2026, lists 2.9% plus Rs 30 for domestic transactions and 3.2% plus Rs 30 for international ones, both excluding tax. It says there are no yearly fees and no minimum balance.',
          'On a Rs 3,000 order that is Rs 87 plus Rs 30: Rs 117, before tax. Other gateways such as PayFast quote their own rates, so ask for the full cost in writing, including tax, set-up charges and how many days until the money reaches your bank.',
        ],
      },
      {
        h: 'Is online payment cheaper than cash on delivery?',
        short: 'Often, once returns are counted. A gateway fee is small and known in advance; a refused COD parcel costs delivery both ways.',
        p: [
          'Compare Rs 117 on a paid order with a returned COD parcel, which in the example from our profit calculator loses Rs 580 in packaging and delivery before counting ads. Someone who has already paid has every reason to accept the parcel.',
          'There is a tax difference too. For tax year 2027, income tax is withheld at 1% on digital payments and 2% on cash on delivery for active taxpayers.',
        ],
      },
      {
        h: 'What do you need to open a gateway account?',
        short: 'Expect to show who you are, that the business is real, and a working website. Each provider has its own list, so ask before you build around one.',
        p: ['Have these ready; a provider may ask for more or less:'],
        list: [
          'Your CNIC and a bank account for the business.',
          'Your NTN or business registration.',
          'A live website with prices, contact details, and delivery, return and privacy policies.',
          'A developer or plugin to connect the gateway to your checkout and test it.',
        ],
      },
      {
        h: 'Which should you add first?',
        short: 'Keep cash on delivery and add bank transfer. Move to a gateway when checking transfers by hand takes too long.',
        p: [
          'A small discount or free delivery for paying online can move some customers over without losing the ones who only trust cash. Work out the discount from what a return costs you, not from a guess.',
          'In an Automazio store, cash on delivery works from day one, and JazzCash, Easypaisa and card payments are added on request.',
        ],
      },
    ],
    faqs: [
      { q: 'Can I use Stripe or PayPal in Pakistan?', a: 'Check their own lists of supported countries before planning around them. A store based in Pakistan usually needs a local gateway instead.' },
      { q: 'Do I need a company to accept card payments?', a: 'It depends on the gateway. Ask the provider whether it accepts sole proprietors and which documents it needs.' },
      { q: 'Should I remove cash on delivery?', a: 'For most Pakistani brands, no. Keep it, confirm every order before shipping, and give customers a reason to pay online.' },
    ],
    sources: [
      { label: 'Safepay help centre: fee breakdown (updated January 2026)', url: 'https://safepay.helpscoutdocs.com/article/131-safepay-fee-breakdown' },
      { label: 'FBR: Withholding Income Tax Rate Card, tax year 2027 (PDF)', url: 'https://download1.fbr.gov.pk/Docs/202681113864992WithholdingTaxRatesCard2027.pdf' },
    ],
    next: { label: 'Can you use Shopify Payments in Pakistan?', href: '/blog/shopify-payments-pakistan' },
  },
  {
    slug: 'cod-order-confirmation-message',
    title: 'COD order confirmation messages: English and Roman Urdu',
    h1: 'What should a COD order confirmation message say?',
    paint: 'confirmation message',
    metaDescription:
      'Copy-paste COD order confirmation messages in English and Roman Urdu, plus a call script and what to do when the customer does not reply.',
    answer:
      'A good COD confirmation message names your shop, lists the item, total and address, and asks the customer to reply with one word: YES to confirm or NO to cancel. Send it within minutes of the order, while they still remember it, and ship only after a yes. Below are messages you can copy in English and Roman Urdu, with a call script.',
    topic: 'COD operations',
    date: '2026-12-11',
    updated: '2026-12-11',
    readMins: 4,
    inShort: [
      'Include five things: shop name, item, total, address, and one clear question.',
      'Ask for a one-word reply: YES or NO.',
      'Send it within minutes of the order, then remind once.',
      'No answer after a reminder and a call: do not ship.',
      'Never ask for a PIN, password or card number in a confirmation.',
    ],
    sections: [
      {
        h: 'What should the message include?',
        short: 'Enough for the customer to recognise the order and spot a mistake, and one easy question. Anything longer gets skipped.',
        list: [
          'Your shop name, so they know who is writing.',
          'The item, with size or colour.',
          'The total to pay at the door, including delivery.',
          'The delivery address, so they can correct it.',
          'One question with a one-word answer.',
        ],
      },
      {
        h: 'Which message can I copy in English?',
        short: 'Replace the words in square brackets. Keep it short enough to read without scrolling.',
        list: [
          'Confirmation: “Hi [name], thanks for your order from [shop]. [Item, size, colour], Rs [total] cash on delivery, to: [address]. Reply YES to confirm or NO to cancel. If the address is wrong, send us the right one.”',
          'Reminder: “Hi [name], we are holding your [shop] order until you confirm it. Reply YES and we will ship it, or NO to cancel.”',
          'Shipped: “Your [shop] order is on its way with [courier], tracking [number]. Please keep Rs [total] ready for the rider.”',
        ],
      },
      {
        h: 'Which message can I copy in Roman Urdu?',
        short: 'Use it when your customers write to you that way. It reads like a person, not a system.',
        list: [
          'Confirmation: “Assalam o alaikum [name], [shop] se order karne ka shukriya. [Item, size, colour], total Rs [total], cash on delivery. Address: [address]. Confirm karne ke liye HAAN likhein, cancel karne ke liye NAHI. Address ghalat ho to sahi address bhej dein.”',
          'Reminder: “[name], aap ka [shop] ka order abhi confirm nahi hua. HAAN likh dein to hum bhej dete hain, warna NAHI likh dein.”',
          'Shipped: “Aap ka [shop] ka order [courier] se rawana ho gaya hai, tracking [number]. Rider ke liye Rs [total] tayyar rakhein.”',
        ],
      },
      {
        h: 'What should I say on a confirmation call?',
        short: 'Say who you are, read the order back, and ask a question. The whole call should take under a minute.',
        list: [
          '“Assalam o alaikum, main [shop] se baat kar raha/rahi hoon. Aap ne [item] order kiya tha, sahi?”',
          '“Total Rs [total] hai, rider ko cash dena hoga. Address [address] hai, koi nishani bata dein?”',
          '“Parcel [day] tak aa jaye ga. Is number par call uthayenge? Shukriya.”',
        ],
        after: ['Ask for a landmark. It helps the rider find a thin address, and someone who never meant to order often says so at this point.'],
      },
      {
        h: 'What if the customer does not reply?',
        short: 'Remind once, call once, then hold the order. Paying a courier to carry an unconfirmed parcel is a gamble with your money.',
        list: [
          'Straight away: send the confirmation.',
          'A few hours later: send one reminder.',
          'Next morning: call once.',
          'Still nothing: mark it unconfirmed and leave it on the shelf. Ship it if they get back to you.',
        ],
        after: [
          'If you get more than a few orders a day, doing this by hand takes over your morning. In an Automazio store the confirmation goes out by itself and the customer’s answer shows next to the order.',
        ],
      },
    ],
    faqs: [
      { q: 'Should I message or call to confirm a COD order?', a: 'Message first, because it is quick and leaves a record. Call the ones who do not reply, and call for expensive orders.' },
      { q: 'How soon should I confirm an order?', a: 'Within minutes if you can. The longer you wait, the more likely the customer has changed their mind or forgotten.' },
      { q: 'Can I ask for an advance in the message?', a: 'Yes, for costly items or customers who returned a parcel before. Explain why, and give the account name so they can check it is really you.' },
    ],
    sources: [],
    next: { label: 'How to cut COD returns in Pakistan', href: '/blog/reduce-cod-returns-pakistan' },
  },
  {
    slug: 'return-exchange-policy-online-store-pakistan',
    title: 'Return policy for a Pakistani online store: free template',
    h1: 'What should your online store’s return policy say?',
    paint: 'return policy',
    metaDescription:
      'A return and exchange policy template for Pakistani online stores, what Punjab consumer law asks you to disclose, and how to choose fair terms for COD.',
    answer:
      'A return policy should say how many days customers have, what condition the item must be in, who pays the return delivery, how refunds are sent, and what cannot be returned. Punjab’s Consumer Protection Act requires sellers to disclose the policy clearly before the sale is completed. Put it on its own page, link it at checkout, and copy our template to start.',
    topic: 'Selling online',
    date: '2026-12-11',
    updated: '2026-12-11',
    readMins: 5,
    inShort: [
      'Answer five things: days, condition, who pays delivery, how you refund, what is excluded.',
      'Punjab law: disclose the policy before the sale is completed, and give a receipt.',
      'Wrong or damaged item: you pay. Changed mind: the customer usually pays.',
      'On COD orders you send the refund yourself, so say how long it takes.',
    ],
    sections: [
      {
        h: 'What must a return policy cover?',
        short: 'The five questions a customer asks before buying: how long, in what condition, who pays, how the money comes back, and what is not returnable.',
        table: {
          caption: 'The five decisions, with a starting point for small brands',
          head: ['Question', 'A starting point', 'Why'],
          rows: [
            ['How many days?', '7 days from delivery', 'Long enough to try it on, short enough to resell'],
            ['What condition?', 'Unused, with tags and packaging', 'So you can sell it again'],
            ['Who pays the return?', 'You for your mistake, the customer otherwise', 'Fair, and easy to explain'],
            ['Refund or exchange?', 'Exchange first, refund if it is not available', 'Keeps the sale'],
            ['What is excluded?', 'Sale items, innerwear, custom-made', 'Hard to resell'],
          ],
          note: 'These are starting points, not legal requirements. Pick what you can actually honour.',
        },
      },
      {
        h: 'What does the law in Punjab say?',
        short: 'The Punjab Consumer Protection Act 2005 says your return and refund policy must be disclosed clearly before the transaction is completed.',
        p: [
          'Section 20 of the Act covers return and refund policy and refers to a sign at the point of purchase. It does not mention websites; the sensible equivalent is a visible link on the product page and at checkout. Section 19 requires a receipt showing the date, the goods, the quantity and price, and the seller’s name and address.',
          'Section 21 bans misleading claims about a product’s quality, style or origin. So do not rely on a “no returns” line if what arrives is not what you showed. Other provinces have their own laws, and this is not legal advice.',
        ],
      },
      {
        h: 'Can I copy a return policy template?',
        short: 'Yes, use the one below. Change the words in square brackets and delete anything you will not honour.',
        list: [
          'Returns: “You can return or exchange an item within [7] days of delivery. It must be unused, with its tags and original packaging.”',
          'Our mistake: “If we sent the wrong, damaged or faulty item, send us a photo within [2] days. We will replace it or refund you in full, and we pay the delivery.”',
          'Changed your mind: “You can exchange for another size, colour or item. You pay the return delivery of Rs [amount].”',
          'Refunds: “We refund by bank transfer or mobile wallet within [7] working days of receiving the item. Delivery charges are not refunded unless the mistake was ours.”',
          'Not returnable: “[Sale items, innerwear, opened cosmetics and custom-made orders] cannot be returned unless they arrive damaged or wrong.”',
          'How to start: “Contact us at [number or email] with your order number and the reason. Please do not send a parcel back before we reply.”',
        ],
      },
      {
        h: 'How do refunds work on cash-on-delivery orders?',
        short: 'The customer paid the courier in cash, so you send the money back yourself. Ask for account details only after the item is received and checked.',
        p: [
          'Tell customers on the policy page that you will never ask for a PIN, password or one-time code. Scammers copy shops and message their customers about “refunds”.',
          'Offer an exchange first. If a piece of clothing came back over size, a customer who gets the right one keeps the order.',
        ],
      },
      {
        h: 'Does an easy return policy cause more returns?',
        short: 'It may bring a few more, but it also helps hesitant people buy. Refused COD parcels are a different problem, and no policy controls those.',
        p: [
          'A refused parcel happens at the door, before your policy applies. You cut those by confirming orders and showing the product honestly. Track the reasons people give for returns; if one product keeps coming back for size, fix its size chart.',
        ],
      },
    ],
    faqs: [
      { q: 'Can I say “no returns, no exchange” in Pakistan?', a: 'You can disclose strict terms before the sale, but do not expect them to cover a faulty item or one that differs from what you showed. Ask a lawyer about your own case.' },
      { q: 'Where should the return policy go on my website?', a: 'On its own page, linked from the footer, each product page and the checkout.' },
      { q: 'Should customers be allowed to open the parcel before paying?', a: 'Only if your courier offers it and you agree. Say clearly on your site whether you do.' },
    ],
    sources: [
      { label: 'Punjab Consumer Protection Act 2005 (text of the Act, PDF)', url: 'https://khalidzafar.com/wp-content/files_mf/1527069567ThePunjabConsumerProtectionAct2005.pdf' },
    ],
    next: { label: 'How to cut COD returns in Pakistan', href: '/blog/reduce-cod-returns-pakistan' },
  },
  {
    slug: 'start-online-clothing-brand-pakistan',
    title: 'How to start an online clothing brand in Pakistan (2027)',
    h1: 'How do you start an online clothing brand in Pakistan?',
    paint: 'clothing brand',
    metaDescription:
      'Start a clothing brand in Pakistan step by step: one product, honest costing, NTN, photos, COD, courier, first ads, and when to get a website.',
    answer:
      'Start with one product for one kind of customer, make a small batch, and work out your profit after returns before you spend on ads. Register with the FBR, because couriers may only serve registered sellers. Sell on Instagram with cash on delivery first, confirm every order, and add your own website once orders come in steadily and messages become hard to manage.',
    topic: 'Getting started',
    date: '2026-12-11',
    updated: '2026-12-11',
    readMins: 6,
    inShort: [
      'One product, one customer, a small first batch.',
      'Price from your costs, including returned parcels and ads.',
      'Get an NTN: couriers are barred from serving unregistered sellers.',
      'Show a real size chart and real photos. They prevent returns.',
      'Instagram and COD first, a website once orders are steady.',
    ],
    sections: [
      {
        h: 'What should you sell first?',
        short: 'One product you can make well and describe in a sentence. A narrow start is cheaper to stock and easier to advertise.',
        p: [
          '“Women’s clothing” is hard to sell because it could be anyone’s. “Plain cotton kurtas for office wear, in five colours” tells a customer at once whether it is for her. It also means five colours of one pattern instead of twenty designs that may not sell.',
          'Order a small batch, wear it, wash it and check the stitching and the shrinkage yourself. A fault you find now costs one piece; a fault customers find can cost a delivery both ways.',
        ],
      },
      {
        h: 'How do you set the price?',
        short: 'Add up everything one order costs, including its share of returned parcels and ads, then add profit. Copying a competitor’s price can mean selling at a loss.',
        table: {
          caption: 'Pricing one kurta (example numbers, PKR)',
          head: ['', 'Amount'],
          rows: [
            ['Selling price', '3,000'],
            ['Fabric, stitching and finishing', '−1,200'],
            ['Packaging', '−80'],
            ['Delivery', '−250'],
            ['Ad cost for the order', '−450'],
            ['Result', 'Rs 1,020 when delivered'],
          ],
          note: 'Example only. A returned order loses money, so the true average is lower: Rs 610 per shipped order at a 20% return rate and Rs 250 return delivery. Tax is also withheld on each sale.',
        },
      },
      {
        h: 'What do you need to register?',
        short: 'An NTN from the FBR. It says every online seller must register, and couriers and marketplaces may not serve those who have not.',
        p: [
          'You can register as a sole proprietor; you do not need a company to begin. File a return each year so you stay on the Active Taxpayers List, because the income tax withheld on your COD sales is 2% if you are on it and 4% if you are not.',
          'Check that your brand name is free as a domain and as an Instagram handle before you print labels. Consider a trademark with IPO-Pakistan once the brand is selling; clothing is in class 25.',
        ],
      },
      {
        h: 'How do you get the first orders?',
        short: 'Post real photos and videos of people wearing it, answer fast, and put a small ad budget behind the post that already does well.',
        list: [
          'Show it on a person, in daylight, with a short video of the fabric moving. Phone video is fine.',
          'Give a size chart in inches, measured from your own pieces, and say what size the model is wearing.',
          'Put the price in the post. Hiding it fills your inbox with “price?”.',
          'Offer cash on delivery, and confirm every order before shipping.',
          'Advertise only what already sells without ads, and know the most you can pay per order first.',
        ],
      },
      {
        h: 'When do you need your own website?',
        short: 'When orders are steady and messages get lost, or when you start paying for ads. Until then, Instagram is enough.',
        p: [
          'A website takes the size, address and phone number without you typing, lets an ad end in a checkout, and gets you found on Google. It also keeps your customer list if your Instagram account is ever restricted.',
        ],
      },
      {
        h: 'Which mistakes should a new brand avoid?',
        short: 'Too many designs, not knowing your real profit, and shipping unconfirmed orders. All three use up cash before the brand has found its customers.',
        list: [
          'Stocking many designs before one has sold out.',
          'Counting sales instead of profit after returns.',
          'Booking couriers for orders nobody confirmed.',
          'Using photos from another brand. The parcel will not match, and it will come back.',
          'Letting someone else register the domain or own the Instagram login.',
        ],
      },
    ],
    faqs: [
      { q: 'How much money do I need to start a clothing brand in Pakistan?', a: 'It depends on your fabric, stitching and batch size. Add up one small batch, packaging, delivery for the first orders and a week of test ads, and keep enough back to pay for returned parcels.' },
      { q: 'Can I start a clothing brand from home?', a: 'Yes. One tailor or a small stitching unit, a phone camera and an Instagram page are enough to test a first product.' },
      { q: 'Should I sell on Daraz or my own page?', a: 'Daraz brings buyers but charges sellers and keeps the customer relationship. Your own page or website builds your brand. You can use both.' },
      { q: 'Do I need to register a company?', a: 'Not to begin. You can register with the FBR as a sole proprietor. A company makes more sense later, with partners or investors.' },
    ],
    sources: [
      { label: 'FBR: Income Tax Circular No. 01 of 2025-26, seller registration (PDF)', url: 'https://download1.fbr.gov.pk/Docs/2025841183918948CircularNo01of2025-26IncomeTax.pdf' },
      { label: 'FBR: Withholding Income Tax Rate Card, tax year 2027 (PDF)', url: 'https://download1.fbr.gov.pk/Docs/202681113864992WithholdingTaxRatesCard2027.pdf' },
    ],
    next: { label: 'What tax does an online seller pay?', href: '/blog/online-business-tax-pakistan' },
  },
  {
    slug: 'meta-ads-budget-pakistan',
    title: 'Meta ads budget in Pakistan: how much to spend (2027)',
    h1: 'How much should you spend on Meta ads in Pakistan?',
    paint: 'spend on Meta ads',
    metaDescription:
      'Work out a Meta ads budget from your own numbers: the most you can pay per order, the ~50 results Meta needs each week to learn, and how daily budgets flex.',
    answer:
      'Start from the most you can pay for one order and still make money, then set a budget that can buy about 50 orders a week. Meta says an ad set usually leaves its learning phase after about 50 results in a week. In our worked example, that limit is Rs 1,060 per order, and a Rs 450 cost per order needs about Rs 3,200 a day.',
    topic: 'Ads',
    date: '2026-12-10',
    updated: '2026-12-10',
    readMins: 5,
    inShort: [
      'Meta does not publish ad prices: cost comes from an auction and depends on your goal, bid and ad quality.',
      'Your ceiling is break-even ad cost per order: what an order earns after product, delivery and returns.',
      'Meta’s learning phase usually ends after about 50 results in a week, so budget for that many.',
      'A daily budget can be overspent by up to 75% on a day, but never more than 7× the daily budget in a week.',
      'Your daily budget does not include VAT or tax, so the amount charged can be higher.',
    ],
    sections: [
      {
        h: 'How does Meta decide what an ad costs?',
        short: 'There is no price list. Meta runs an auction, and what you pay depends on your objective, bid strategy, budget and how good your ad is.',
        p: [
          'Meta’s pricing page says several factors drive a campaign’s cost, including ad quality, bidding strategy, performance goal, budget type and objective. That is why two brands in the same city can pay very different amounts for an order.',
          'So the useful question is not “what do Meta ads cost” but “what can I afford to pay for one order”. That number comes from your own margins.',
        ],
      },
      {
        h: 'What is the most I can pay for one order?',
        short: 'Your break-even ad cost per order: what a shipped order earns on average after product, packaging, delivery and returns, before ads.',
        p: ['Example numbers only, the same ones as our COD profit calculator. Use your own.'],
        table: {
          caption: 'Break-even ad cost per order (example, PKR)',
          head: ['', 'Amount'],
          rows: [
            ['Delivered order, before ads (3,000 − 1,200 − 80 − 250)', '1,470'],
            ['Returned order, before ads (packaging, delivery both ways)', '−580'],
            ['Return rate', '20%'],
            ['Result', '0.8 × 1,470 − 0.2 × 580 = Rs 1,060'],
          ],
          note: 'If you pay more than this per order placed, you lose money on average. Stay well below it to leave profit.',
        },
        after: ['At Rs 450 per order, this example keeps Rs 610 per shipped order. Every point of return rate you cut raises the ceiling.'],
      },
      {
        h: 'How big should my daily budget be?',
        short: 'Big enough to get about 50 results a week, because that is when Meta says an ad set usually leaves the learning phase and delivers stably.',
        p: [
          'Meta’s help centre says ad sets exit the learning phase after about 50 results in the week after the last significant edit, and that results are less stable with a higher cost per result while learning.',
          'Example: if an order costs you about Rs 450 in ads and you optimise for purchases, 50 orders a week is about Rs 22,500, or roughly Rs 3,200 a day. If that is more than you can spend, optimise for an easier event, such as landing page views, which Meta notes can need less budget than purchases.',
          'If you use a cost-per-result goal, Meta recommends a daily budget at least five times that goal.',
        ],
      },
      {
        h: 'Why did Meta spend more than my daily budget?',
        short: 'Daily budgets are averages over a week. Meta can spend up to 75% more on a good day, but never more than 7× your daily budget across the week.',
        list: [
          'Per day: spend won’t exceed 175% of your daily budget.',
          'Per week (Sunday to Saturday): spend won’t exceed 7 times your daily budget.',
          'Tax: your daily budget does not include VAT, so if you are charged VAT the total can be higher than the budget.',
        ],
      },
      {
        h: 'How do I stop wasting ad money while learning?',
        short: 'Don’t edit ad sets during learning, keep fewer ad sets, and keep budgets steady. Each significant edit restarts learning.',
        p: [
          'Meta advises waiting to edit until an ad set is out of learning, avoiding many small ad sets, and using realistic budgets without frequent changes. Judge an ad after it has had a fair week, not after one day.',
          'Then track cost per order against your break-even number every day. Our COD profit calculator does the maths, and an Automazio store can add profit tracking so ad cost, returns and profit sit next to your orders.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the minimum budget for Meta ads in Pakistan?', a: 'Meta sets the minimum in Ads Manager based on your currency, objective, bid strategy and other settings, and shows an alert if your budget is too low. It does not publish one fixed figure for Pakistan.' },
      { q: 'How much does one sale cost on Facebook or Instagram ads?', a: 'There is no standard figure: it comes from Meta’s auction and depends on your product, ad and audience. Work out the most you can pay from your margins and return rate, then test against it.' },
      { q: 'How long should I run an ad before judging it?', a: 'At least a week. Meta recommends a budget that runs at least seven days so it can learn, and ad sets usually leave learning after about 50 results in a week.' },
      { q: 'Is tax included in my Meta ads budget?', a: 'No. Meta says your daily budget does not include VAT, so if VAT applies the total charged can be more than the budget.' },
    ],
    sources: [
      { label: 'Meta Business Help Centre: about the learning phase', url: 'https://www.facebook.com/business/help/112167992830700' },
      { label: 'Meta Business Help Centre: best practices for minimum budgets', url: 'https://www.facebook.com/business/help/203183363050448' },
      { label: 'Meta Business Help Centre: about daily budgets', url: 'https://www.facebook.com/business/help/190490051321426' },
      { label: 'Meta Business Help Centre: about value-added tax (VAT)', url: 'https://www.facebook.com/business/help/155641834501332' },
      { label: 'Meta for Business: ads pricing overview', url: 'https://www.facebook.com/business/ads/pricing' },
    ],
    next: { label: 'Work out your numbers with the COD profit calculator', href: '/blog/cod-profit-calculator' },
  },
  {
    slug: 'cod-profit-calculator',
    title: 'COD profit calculator: real profit per order after returns',
    h1: 'How much do you really make on each COD order?',
    paint: 'really make',
    metaDescription:
      'Free COD profit calculator for Pakistani sellers. Enter price, costs, ad spend and return rate to see real profit per shipped order and your break-even rate.',
    answer:
      'Real profit per cash-on-delivery order is what a delivered order makes, minus what returned orders lose, weighted by your return rate. Enter your selling price, product cost, packaging, delivery, return delivery, ad cost per order and return rate in the calculator. It shows your real profit per shipped order and the return rate at which you stop making money. Nothing you type is saved.',
    topic: 'COD operations',
    date: '2026-12-10',
    updated: '2026-12-10',
    readMins: 4,
    inShort: [
      'Profit per shipped order = (1 − return rate) × delivered result + return rate × returned result.',
      'A returned COD order still costs packaging, delivery both ways and the ad that brought it.',
      'Break-even return rate = delivered profit ÷ (delivered profit + loss on a return).',
      'With the example numbers, a 20% return rate turns Rs 1,020 per delivered order into Rs 610 per shipped order.',
    ],
    sections: [
      {
        h: 'How does the calculator work it out?',
        short: 'It works out what one delivered order makes and what one returned order loses, then blends the two using your return rate.',
        list: [
          'Delivered order = selling price − product cost − packaging − delivery out − ad cost per order.',
          'Returned order = −(packaging + delivery out + return delivery + ad cost per order). The product comes back, so its cost is not lost.',
          'Real profit per shipped order = (1 − return rate) × delivered order + return rate × returned order.',
        ],
        p: ['The starting numbers are the example from our guide to real profit per COD order. Replace them with your own.'],
      },
      {
        h: 'What is a break-even return rate?',
        short: 'It is the share of returned parcels at which your profit per shipped order hits zero. Above it, every order you ship loses money on average.',
        p: [
          'Break-even return rate = delivered profit ÷ (delivered profit + loss on one return). With the example numbers that is 1,020 ÷ (1,020 + 1,030), or about 50%.',
          'The gap between your real return rate and the break-even rate is your safety margin. A product with thin margins and expensive ads can have a break-even rate low enough that one bad week of returns wipes out the month.',
        ],
      },
      {
        h: 'Which numbers should I put in?',
        short: 'Use averages from your last month of orders, not hopes. The two that matter most are ad cost per order and return rate.',
        table: {
          caption: 'Where to find each number',
          head: ['Input', 'Where it comes from'],
          rows: [
            ['Selling price', 'What the customer pays, including any delivery charge you collect'],
            ['Product cost', 'Your purchase or making cost for one unit'],
            ['Packaging', 'Box, flyer, tape and inserts for one parcel'],
            ['Delivery out', 'Your courier’s charge for the parcel, plus its COD fee if it takes one'],
            ['Return delivery', 'What your courier charges when a parcel comes back'],
            ['Ad cost per order', 'Last month’s ad spend ÷ orders placed (not delivered)'],
            ['Return rate', 'Returned parcels ÷ shipped parcels, last month'],
          ],
        },
      },
      {
        h: 'How do I raise my profit per order?',
        short: 'Lower the return rate first: confirm every COD order before you ship it. Then work on ad cost per order and on price.',
        p: [
          'Returns hurt twice: the order earns nothing and still costs delivery both ways. Confirming each order with the customer before booking the courier stops fake and impulse orders before they cost you anything.',
          'In an Automazio store, every COD order is confirmed on WhatsApp before it is booked, and profit tracking after returns can be added, so these numbers update on their own from real orders.',
        ],
      },
    ],
    faqs: [
      { q: 'Should ad cost be per order or per delivered order?', a: 'Per order placed. Ads pay for orders, not deliveries, so a returned order still used its share of ad spend. The return rate in the calculator then accounts for the orders that come back.' },
      { q: 'What if my courier does not charge for returns?', a: 'Set return delivery to 0. A returned order will still lose packaging, delivery out and its ad cost.' },
      { q: 'Does the calculator save my numbers?', a: 'No. It runs in your browser and nothing is sent or stored.' },
    ],
    sources: [],
    next: { label: 'How to cut COD returns in Pakistan', href: '/blog/reduce-cod-returns-pakistan' },
  },
  {
    slug: 'daraz-vs-own-website-pakistan',
    title: 'Daraz vs your own website: which is better in Pakistan? (2027)',
    h1: 'Should you sell on Daraz or on your own website?',
    paint: 'your own website',
    metaDescription:
      'Daraz brings shoppers but takes a commission, pays out after delivery and keeps the customer. Your own website keeps all three. How to choose, or use both.',
    answer:
      'Use Daraz to be found and your own website to keep what you build. Daraz brings shoppers, but under its Marketplace Agreement it takes a commission on every sale, pays out at least 15 days after delivery, controls where your products appear and limits how you use buyers’ details. Your own website has no commission and keeps the customer, but you must bring the traffic yourself.',
    topic: 'Selling online',
    date: '2026-12-10',
    updated: '2026-12-10',
    readMins: 6,
    inShort: [
      'Daraz charges a commission as a percentage of your listed price, set by product category and deducted from your payout.',
      'Daraz pays sellers twice a month, starting at least 15 days after an order is delivered.',
      'Daraz decides where your products appear and can delist a seller without prior notice.',
      'Buyer details from Daraz orders may only be used for those orders, so you cannot build your own customer list from them.',
      'Your own website has no commission and keeps the customer, but you pay to build it and to bring visitors.',
    ],
    sections: [
      {
        h: 'How does Daraz charge sellers?',
        short: 'Daraz takes a commission on each sale, calculated as a percentage of your listed price including taxes. The rate depends on the product category.',
        p: [
          'Under the Daraz Marketplace Agreement, Daraz acts as the seller’s commission agent. Commission is a percentage of the listed price inclusive of taxes, taken at the rate in Daraz’s commission schedule for your category, and deducted when Daraz pays you out. Daraz can change the percentage with 14 days’ notice.',
          'The agreement also lets Daraz charge fees for extra services such as pick-up, cross-docking and product photos, and deduct them from your payouts. It states no listing or registration fee. For your exact commission, check the Marketplace Commission Structure in your Daraz seller account.',
        ],
      },
      {
        h: 'When does Daraz pay you?',
        short: 'Twice a month, into your bank account, and only once an order has been delivered for at least 15 days. Returned orders are clawed back in the next cycle.',
        p: [
          'Daraz pays the listed price minus commission, fees and any penalties, on a bi-monthly basis. Payment for a product starts no sooner than 15 days after it is delivered, and if an order is returned later, Daraz deducts it from the next payout.',
          'For a small brand this means cash sits with Daraz for two to six weeks after you have already paid for stock and packaging. Plan your stock buying around that gap.',
        ],
      },
      {
        h: 'What do you give up by selling only on Daraz?',
        short: 'Control. Daraz decides where your products appear, ranks sellers with daily order limits, can delist without notice, and limits how you use buyer details.',
        list: [
          'Placement: how and where your products are featured is at Daraz’s sole discretion.',
          'Ranking: Daraz ranks sellers on performance, and each rank comes with a daily order limit.',
          'Delisting: Daraz may delist, downgrade or upgrade a seller at any time without prior notice.',
          'Customers: buyer information may be used only for the purposes of the agreement, so a Daraz buyer is Daraz’s customer, not yours.',
          'Price: your listed price on Daraz may not be higher than the price on your own sales channels.',
          'Returns: Daraz may bill you the shipping cost of rejected deliveries and returns.',
        ],
      },
      {
        h: 'How does Daraz compare with your own website?',
        short: 'Daraz is quicker to start and brings its own shoppers. Your own website costs more upfront but has no commission and lets you keep and re-market to customers.',
        table: {
          caption: 'Daraz marketplace vs your own website, for a Pakistani brand',
          head: ['', 'Daraz', 'Your own website'],
          rows: [
            ['Who brings shoppers', 'Daraz, from its own traffic', 'You: Instagram, ads, Google, word of mouth'],
            ['Cost per sale', 'Category commission plus any service fees', 'No commission; courier and payment charges only'],
            ['When you get paid', 'Twice a month, 15+ days after delivery', 'Depends on your courier’s COD payment cycle'],
            ['Customer details', 'Usable only for that Daraz order', 'Yours, for repeat sales and offers'],
            ['Where you appear', 'Decided by Daraz', 'Decided by you'],
            ['Brand look', 'Daraz’s product page template', 'Your own design'],
          ],
          note: 'Daraz terms from the Daraz Pakistan Marketplace Agreement, read December 2026.',
        },
      },
      {
        h: 'Should a Pakistani brand use both?',
        short: 'For most growing brands, yes: Daraz for discovery, your own website for repeat customers, ads and the brand itself. Move loyal buyers to your site over time.',
        p: [
          'Daraz is a good way to test products and reach shoppers who search there first. But every repeat sale through Daraz pays commission again, and you can never message those buyers yourself. Your own website is where a returning customer costs you nothing extra, and where your ads, reviews and Google rankings build up for you.',
          'Keep prices consistent across both, because Daraz’s agreement does not allow your Daraz price to be higher than your own channels. On your own site, confirm every cash-on-delivery order before shipping to keep returns down.',
        ],
      },
    ],
    faqs: [
      { q: 'How much commission does Daraz charge?', a: 'It depends on the product category. Daraz charges a percentage of your listed price including taxes, set in its commission schedule, and deducts it from your payout. Check the Marketplace Commission Structure in your seller account for your category’s rate.' },
      { q: 'How often does Daraz pay sellers?', a: 'Twice a month, into your bank account in rupees. Payment for an order starts no sooner than 15 days after it has been delivered, and returns are deducted from the next payout.' },
      { q: 'Can I contact my Daraz customers to sell to them again?', a: 'The Marketplace Agreement says customer information may be used solely for the purposes of the agreement, so you should not use Daraz buyers’ details for your own marketing. Your own website lets you build that customer list.' },
      { q: 'Can I sell cheaper on my own website than on Daraz?', a: 'Daraz’s agreement says your listed price on Daraz may not be higher than the price you offer through your own sales channels, so your own site should not undercut your Daraz price.' },
      { q: 'Is there a fee to open a Daraz seller account?', a: 'The Marketplace Agreement does not state any listing or registration fee. Daraz earns through commission and fees for optional services such as pick-up.' },
    ],
    sources: [
      { label: 'Daraz Pakistan: Marketplace Agreement', url: 'https://pages.daraz.pk/wow/i/pk/help/marketplace-agreement?hybrid=1' },
      { label: 'Daraz University (commission structure, inside the seller account)', url: 'https://university.daraz.pk/' },
    ],
    next: { label: 'See what an owned store includes', href: 'https://stores.automazio.com/features' },
  },
  {
    slug: 'shopify-payments-pakistan',
    title: 'Shopify Payments in Pakistan: not available. What to use (2027)',
    h1: 'Can you use Shopify Payments in Pakistan?',
    paint: 'Shopify Payments',
    metaDescription:
      'Shopify Payments is not available in Pakistan. What Pakistani Shopify stores use instead (COD, bank transfer or a gateway app) and the extra fee involved.',
    answer:
      'No. Shopify Payments is not available to stores based in Pakistan: Shopify’s Help Center lists 41 supported countries and Pakistan is not one of them. Pakistani Shopify stores take cash on delivery, bank transfer, or online payments through a third-party gateway app such as PayFast or Safepay. Shopify adds a transaction fee on gateway payments, but not on cash on delivery or bank transfers.',
    topic: 'E-commerce payments',
    date: '2026-12-10',
    updated: '2026-12-10',
    readMins: 5,
    inShort: [
      'Shopify Payments works in 41 countries (Shopify Help Center, December 2026). Pakistan is not on the list.',
      'Pakistani stores use cash on delivery, bank transfer, or a third-party payment gateway app.',
      'PayFast and Safepay both have apps on the Shopify App Store. Both are free to install and charge per transaction.',
      'Shopify charges a third-party transaction fee on gateway payments. Cash on delivery and bank transfers are not charged it.',
    ],
    sections: [
      {
        h: 'Why can’t Pakistani stores use Shopify Payments?',
        short: 'Shopify Payments only works for businesses in the countries Shopify supports, and Pakistan is not one of them. Shopify’s own advice is to use a third-party provider.',
        p: [
          'Shopify Payments is Shopify’s built-in way to take card payments. It is only offered to businesses based in the countries on Shopify’s supported list. In December 2026 that list has 41 countries, including the United States, the United Kingdom, the United Arab Emirates, Singapore and most of the European Union. Pakistan is not on it.',
          'Shopify’s Help Center is direct about what to do instead: if your country is not listed, you need to use a third-party payment provider. Your Shopify store still works normally; only the payment part changes.',
        ],
      },
      {
        h: 'What do Pakistani Shopify stores use instead?',
        short: 'Three options: cash on delivery, direct bank transfer, and a payment gateway app for cards and bank accounts. Most stores start with cash on delivery.',
        table: {
          caption: 'Payment options for a Shopify store based in Pakistan',
          head: ['Method', 'How the customer pays', 'Shopify third-party fee?'],
          rows: [
            ['Cash on delivery', 'Pays the courier when the parcel arrives', 'No (manual method)'],
            ['Bank transfer', 'Sends money to your account; you check it by hand before shipping', 'No (manual method)'],
            ['Gateway app (for example PayFast or Safepay)', 'Pays by card or bank account at checkout', 'Yes, on top of the gateway’s own fee'],
          ],
          note: 'Fee status from Shopify’s Help Center: manual payment methods such as cash on delivery and bank transfer are not charged third-party transaction fees.',
        },
      },
      {
        h: 'Which payment gateway apps work with Shopify in Pakistan?',
        short: 'PayFast and Safepay both list apps on the Shopify App Store. Both are free to install and charge a fee per transaction; their rates are not on the listings.',
        p: [
          'PayFast’s app describes PayFast as a regulated payment service provider and offers payment by card, bank account and wallet. Safepay’s app is published by Safepay, based in Karachi, and shows payment by card and by bank account.',
          'Neither listing names JazzCash or Easypaisa directly, and neither shows its rates. If mobile wallets matter to your customers, ask the provider which wallets it supports and what it charges before you install it.',
        ],
      },
      {
        h: 'What extra fee does Shopify charge when you use a gateway?',
        short: 'Shopify adds a third-party transaction fee to every payment taken through a gateway app, on top of the gateway’s own charge. The rate depends on your Shopify plan.',
        p: [
          'Shopify’s Help Center says third-party transaction fees apply to all transactions processed through third-party gateways, and that the rate varies by plan. Shopify points to its pricing page for the rate in your country, so check it there for your plan.',
          'Manual methods are the exception: cash on delivery and bank transfers are not charged this fee. You still pay the monthly plan and any apps; see our breakdown of what Shopify costs a Pakistani store each month.',
        ],
      },
      {
        h: 'Should a Pakistani COD brand add online payments at all?',
        short: 'Start with cash on delivery and confirm every order before it ships. Add online payments when enough customers ask to pay in advance.',
        p: [
          'Most Pakistani shoppers still expect cash on delivery, so it is the method to get right first. Confirming each COD order on WhatsApp before booking the courier cuts fake and impulse orders far more than adding a card option does.',
          'In our own builds, every Automazio store takes cash on delivery from day one, and JazzCash, Easypaisa and card payments are added on request. On a store you own there is no platform taking its own transaction fee on top of the gateway’s charge.',
        ],
      },
    ],
    faqs: [
      { q: 'Is Shopify Payments available in Pakistan?', a: 'No. Shopify Payments is only available to businesses in the countries on Shopify’s supported list, and Pakistan is not one of them. Pakistani stores use cash on delivery, bank transfer or a third-party payment gateway.' },
      { q: 'Can I add JazzCash or Easypaisa to my Shopify store?', a: 'Not through Shopify Payments. You need a third-party gateway app that supports mobile wallets. The PayFast and Safepay listings we checked do not name JazzCash or Easypaisa, so confirm wallet support with the provider first.' },
      { q: 'Does Shopify charge a fee on cash on delivery orders?', a: 'No. Shopify’s Help Center says manual payment methods, including cash on delivery and bank transfers, are not charged third-party transaction fees. Your monthly plan and app fees still apply.' },
      { q: 'Do I pay two fees when I use a gateway app on Shopify?', a: 'Yes. The gateway charges its own fee per transaction, and Shopify adds a third-party transaction fee whose rate depends on your plan.' },
    ],
    sources: [
      { label: 'Shopify Help Center: supported countries for Shopify Payments', url: 'https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries' },
      { label: 'Shopify Help Center: pricing plans and billing overview', url: 'https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/pricing-overview' },
      { label: 'Shopify Help Center: third-party payment providers', url: 'https://help.shopify.com/en/manual/payments/third-party-providers' },
      { label: 'Shopify App Store: PayFast Gateway App', url: 'https://apps.shopify.com/payfast-gateway-app' },
      { label: 'Shopify App Store: Safepay Checkout', url: 'https://apps.shopify.com/safepay-checkout' },
    ],
    next: { label: 'What Shopify really costs each month, in PKR', href: '/blog/shopify-cost-per-month-pakistan' },
  },
  {
    slug: 'shopify-cost-per-month-pakistan',
    title: 'Shopify cost per month in Pakistan (2027): plans and apps in PKR',
    h1: 'How much does Shopify really cost a Pakistani store each month?',
    paint: 'really cost',
    metaDescription:
      'Shopify Basic costs $25 a month seen from Pakistan. With a COD confirmation app and one or two more, a typical store pays Rs 10,000–13,000 a month.',
    answer:
      'Shopify’s Basic plan costs $25 a month billed monthly, or $19 a month billed yearly, on the prices Shopify shows in Pakistan; that is about Rs 7,000 or Rs 5,300 a month. A cash-on-delivery store usually adds paid apps for order confirmation and courier booking, so a typical Pakistani store ends up paying around Rs 10,000–13,000 a month, every month it sells.',
    topic: 'E-commerce costs',
    date: '2026-12-05',
    updated: '2026-12-10',
    readMins: 5,
    inShort: [
      'Basic plan: $25/month, or $19/month paid yearly (Shopify’s prices shown in Pakistan, December 2026).',
      'At about Rs 280 to the dollar: roughly Rs 7,000 or Rs 5,300 a month.',
      'COD stores add apps: WhatsApp confirmation apps start free and commonly cost $9–40 a month.',
      'A typical set-up lands around Rs 10,000–13,000 a month, every month you sell.',
    ],
    sections: [
      {
        h: 'What are Shopify’s plan prices in Pakistan?',
        short: 'Basic is $25 a month, Grow $65 and Advanced $399, billed in US dollars. Paying yearly brings them down to $19, $49 and $299 a month.',
        p: [
          'Shopify shows regional prices. Opened from Pakistan in December 2026, its pricing page lists these plans, billed in US dollars:',
        ],
        table: {
          caption: 'Shopify plans as shown on shopify.com/pricing from Pakistan, 5 December 2026',
          head: ['Plan', 'Paid monthly', 'Paid yearly (per month)', 'About, in PKR per month'],
          rows: [
            ['Basic', '$25', '$19', 'Rs 7,000 / Rs 5,300'],
            ['Grow', '$65', '$49', 'Rs 18,200 / Rs 13,700'],
            ['Advanced', '$399', '$299', 'Rs 111,700 / Rs 83,700'],
          ],
          note: 'PKR at about Rs 280 per US dollar. Your card is charged in dollars, so your bank’s rate and any foreign-transaction charges apply; check with your bank.',
        },
        after: [
          'Shopify also says third-party transaction fees may apply if you take online payments through a provider other than Shopify Payments, at a rate that depends on your plan.',
        ],
      },
      {
        h: 'Which apps does a cash-on-delivery store usually add?',
        short: 'Usually a WhatsApp order-confirmation app, often a courier booking app, and sometimes reviews or upsells. Confirmation apps commonly cost about $9–40 a month.',
        p: [
          'The plan is only the shop. Most Pakistani brands sell cash on delivery, and the parts that make COD work here usually come from paid apps:',
        ],
        list: [
          'WhatsApp order confirmation, so fake and impulse COD orders are filtered before you pay a courier. On the Shopify App Store these start with small free tiers and commonly cost about $9–40 a month depending on how many messages you send.',
          'Courier booking and tracking, if you don’t want to copy every address into the courier’s portal by hand.',
          'Reviews, upsells or a page builder, depending on how you sell.',
        ],
      },
      {
        h: 'So what does a typical Pakistani Shopify store pay?',
        short: 'About Rs 12,600 a month for a typical COD store on Basic with two small paid apps, or around Rs 5,300 if you pay yearly and stay on free app tiers.',
        p: ['Three realistic set-ups, using the prices above:'],
        table: {
          caption: 'Example monthly cost, at about Rs 280 per US dollar',
          head: ['Set-up', 'What it includes', 'About, per month'],
          rows: [
            ['Lean', 'Basic paid yearly, only free app tiers', 'Rs 5,300'],
            ['Typical COD store', 'Basic paid monthly, a $10 confirmation app, one more $10 app', 'Rs 12,600'],
            ['Growing brand', 'Grow paid monthly, about $30 of apps', 'Rs 26,600'],
          ],
          note: 'App prices vary by app and by order volume. These are examples to show the shape of the bill, not a quote.',
        },
        after: [
          'Over a year the typical set-up comes to about Rs 1.5 lakh, and it keeps going for as long as the store is open. That is the number to compare against any alternative.',
        ],
      },
      {
        h: 'When is Shopify still worth it?',
        short: 'When you want to launch on your own in a day, sell mainly abroad through Shopify Payments, or depend on a specific Shopify app.',
        p: [
          'Shopify is a good choice if you want to set everything up yourself in a day, if you sell mainly outside Pakistan through Shopify Payments, or if your business depends on a specific Shopify app. The monthly bill buys convenience and a large app store.',
          'If you sell mostly cash on delivery inside Pakistan, the main alternative is a store you own: built once, on your own hosting, with order confirmation and courier booking inside it, so the monthly platform and app fees disappear.',
        ],
      },
    ],
    faqs: [
      { q: 'Is Shopify cheaper if I pay yearly?', a: 'Yes. On the prices shown in Pakistan, Basic drops from $25 to $19 a month when billed yearly, about Rs 5,300 a month instead of Rs 7,000, paid upfront for the year.' },
      { q: 'Does Shopify charge in rupees?', a: 'No. Shopify bills Pakistani stores in US dollars, so the rupee cost moves with the exchange rate and your bank’s card charges.' },
      { q: 'Can I run a COD store on Shopify without paid apps?', a: 'You can start with free app tiers, but most have low monthly limits. Once you have regular orders, confirmation and courier apps usually move to a paid plan.' },
    ],
    sources: [
      { label: 'Shopify pricing page (viewed from Pakistan, 5 Dec 2026)', url: 'https://www.shopify.com/pricing' },
      { label: 'Confirmify WhatsApp COD Verify, Shopify App Store', url: 'https://apps.shopify.com/confirmify' },
      { label: 'CODWatchDog, Shopify App Store', url: 'https://apps.shopify.com/codwatchdog' },
      { label: 'OrderPing: Cash on Delivery, Shopify App Store', url: 'https://apps.shopify.com/orderping-1' },
      { label: 'US dollar to Pakistani rupee rate (Wise)', url: 'https://wise.com/gb/currency-converter/usd-to-pkr-rate' },
    ],
    next: { label: 'Shopify vs your own store: the full comparison', href: 'https://stores.automazio.com/shopify-alternative-pakistan' },
  },
  {
    slug: 'real-profit-per-order-cod',
    title: 'Real profit per COD order: how to calculate it (Pakistan)',
    h1: 'How do you work out the real profit on a COD order?',
    paint: 'real profit',
    metaDescription:
      'Real profit = selling price minus product cost, packaging, delivery and ad cost, adjusted for returns. A worked example in PKR.',
    answer:
      'Real profit per cash-on-delivery order is the selling price minus product cost, packaging, delivery and the ad spend it took to get the order, adjusted for the share of parcels that come back. Returns are what most sellers leave out: in our worked example, a 20% return rate cuts the profit per shipped order from Rs 1,020 to Rs 610.',
    topic: 'COD operations',
    date: '2026-12-05',
    updated: '2026-12-10',
    readMins: 6,
    inShort: [
      'Sales and margin are not profit: delivery, ads and returns come out first.',
      'A returned COD parcel earns nothing but still costs delivery (often both ways), packaging and the ad that brought it.',
      'Work it out per shipped order, using your real return rate.',
      'Track it daily, not at month end, so you can stop a losing product or ad before the money is gone.',
    ],
    sections: [
      {
        h: 'Why isn’t my sales figure my profit?',
        short: 'Because a COD order only becomes money when the courier pays you, and by then you have already paid for the product, packaging, delivery and the ad that brought it.',
        p: [
          'With cash on delivery, an order is only money once the rider collects it and the courier pays you. Until then it has already cost you: the product leaves your stock, you pay for packaging and delivery, and you paid Meta or TikTok to get the order in the first place.',
          'When a parcel comes back, you get the product back but none of those costs. That is why a store can show strong sales on its dashboard and still have less money in the bank each month.',
        ],
      },
      {
        h: 'What goes into the calculation?',
        short: 'Six things: selling price, product cost, packaging, delivery with any COD fee, ad cost per order, and your return rate with what each return costs you.',
        list: [
          'Selling price: what the customer pays, including any delivery charge you collect from them.',
          'Product cost: what one unit costs you to buy or make.',
          'Packaging: box, flyer, tape, inserts.',
          'Delivery: your courier’s charge for the parcel, plus any COD handling fee your courier takes.',
          'Ad cost per order: your ad spend divided by the number of orders it produced.',
          'Return rate: of the parcels you ship, the share that comes back, and what a return costs you.',
        ],
      },
      {
        h: 'What does a worked example look like?',
        short: 'In this example a delivered order makes Rs 1,020 and a returned one loses Rs 1,030, so at a 20% return rate each shipped order earns about Rs 610.',
        p: ['Example numbers only, to show the method. Use your own.'],
        table: {
          caption: 'One product, per order, in PKR (example numbers)',
          head: ['', 'Delivered order', 'Returned order'],
          rows: [
            ['Customer pays', '3,000', '0'],
            ['Product cost', '−1,200', '0 (stock comes back)'],
            ['Packaging', '−80', '−80'],
            ['Delivery out', '−250', '−250'],
            ['Return delivery', '0', '−250'],
            ['Ad cost for the order', '−450', '−450'],
            ['Result', '+1,020', '−1,030'],
          ],
          note: 'Example only. Courier charges, return charges and ad costs differ by courier, city, weight and campaign.',
        },
        after: [
          'If 20% of shipped parcels come back, the real profit per shipped order is 0.8 × 1,020 + 0.2 × (−1,030) = Rs 610, not the Rs 1,020 a delivered order suggests and far from the Rs 1,800 “margin” between price and product cost.',
          'At a 30% return rate the same product makes about Rs 405 per shipped order. Returns move profit more than almost anything else, which is why confirming COD orders before shipping matters so much.',
        ],
      },
      {
        h: 'How do I track this every day?',
        short: 'Keep one row per order with its status and costs, and update it every day, so a losing product or ad is caught before the money is gone.',
        p: [
          'A spreadsheet works if you update it daily: one row per order with its status (delivered, returned, in transit), product cost, delivery charge and the day’s ad cost per order. Add up delivered results and subtract returned costs.',
          'The easier way is to have the store do it. In an Automazio store, product cost, delivery charges and returns come off every order, and the reports show net sales and profit after returns in the same admin as your orders.',
        ],
      },
    ],
    faqs: [
      { q: 'Should I count ad spend per order or per delivered order?', a: 'Count it per order placed, then let the return rate do its work. Ads pay for orders, not for deliveries, so a returned order still used up its share of ad spend.' },
      { q: 'What is a good profit per order?', a: 'It depends on your price and category. The useful test is whether real profit per shipped order, after returns and ads, stays clearly above zero when your return rate has a bad week.' },
      { q: 'Do returned products count as a loss?', a: 'Only if they come back damaged or unsellable. Otherwise the stock returns, and the loss is the delivery, packaging and ad cost.' },
    ],
    sources: [],
    next: { label: 'Profit tracking in an Automazio store', href: 'https://stores.automazio.com/features/profit-tracking' },
  },
  {
    slug: 'reduce-cod-returns-pakistan',
    title: 'How to reduce COD returns in Pakistan: 8 fixes that work',
    h1: 'How can you cut cash-on-delivery returns in Pakistan?',
    paint: 'cut',
    metaDescription:
      'The biggest lever is confirming every order before it ships. Then clean addresses, honest product pages, fast dispatch and tracking which cities return most.',
    answer:
      'The most effective way to reduce cash-on-delivery returns is to confirm every order with the customer on WhatsApp or by phone before you book the courier, so fake, mistaken and impulse orders never leave your warehouse. After that, returns fall when addresses are complete, product pages are honest, parcels go out fast and you track which cities, products and customers return most.',
    topic: 'COD operations',
    date: '2026-12-05',
    updated: '2026-12-10',
    readMins: 5,
    inShort: [
      'Confirm every COD order before shipping. It is the single biggest lever.',
      'Check the phone number and full address at confirmation.',
      'Show real photos, sizes and delivery times so the parcel matches what was expected.',
      'Ship within a day: the longer the wait, the more customers change their mind.',
      'Track returns by city, product, courier and customer, and act on the pattern.',
    ],
    sections: [
      {
        h: 'Why do COD orders come back?',
        short: 'Because placing a COD order costs the customer nothing. Some orders are fake or impulsive; others fail on a thin address, a phone that is off or a product that disappoints.',
        p: [
          'Placing a COD order costs the customer nothing, so some orders are never meant seriously: someone testing, ordering twice by mistake, or ordering on impulse and changing their mind by the time the rider calls. Others come back because the address was incomplete, the phone was off, or the product did not match what they expected.',
          'Each of these has a different fix, and most of them can be dealt with before the parcel leaves.',
        ],
      },
      {
        h: 'What actually reduces returns?',
        short: 'Confirming every order before booking the courier does the most. Complete addresses, honest product pages, fast dispatch, delivery updates and tracking returns by city and product do the rest.',
        list: [
          'Confirm every order before booking the courier. A WhatsApp message or call asking the customer to confirm or cancel filters out most fake and impulse orders. Only ship confirmed ones.',
          'Check the address and phone at confirmation. Ask for a landmark or nearest known place if the address is thin, and make sure the number is the one the customer will answer.',
          'Make the product page honest. Real photos, a size chart for clothing, the actual material and colour. A parcel that matches the page is rarely refused.',
          'State delivery times clearly, and meet them. Customers refuse parcels that arrive after they stopped waiting.',
          'Dispatch the same or next day. Speed reduces second thoughts.',
          'Message the customer when the parcel ships and when it is out for delivery, so they know to expect the rider and have cash ready.',
          'Ask for a small advance on high-value orders or from customers who returned before. Many serious buyers accept it when it is explained.',
          'Track returns by city, product, courier and customer phone number. If one product or one area keeps coming back, fix the page, change courier or stop advertising there.',
        ],
      },
      {
        h: 'Which of these should I start with?',
        short: 'Order confirmation, because it works on every order and costs far less than one returned parcel. Then dispatch speed and the product page.',
        p: [
          'Confirmation acts on every single order, while the other fixes each help a share of them. Tracking returns by city and customer comes next, once you have a few weeks of data to look at.',
        ],
      },
      {
        h: 'Can the store do this for me?',
        short: 'Yes. An Automazio store sends every COD order a WhatsApp confirmation, shows the answer next to the order, and lets you book the courier only for confirmed ones.',
        p: [
          'Courier booking and tracking happen in the same admin, so the status of every parcel is in one place, and nobody on your team has to call customers one by one.',
        ],
      },
    ],
    faqs: [
      { q: 'Does order confirmation really reduce returns?', a: 'It removes the orders that were never going to be accepted (fake, duplicate and impulse orders) before you pay to ship them. It cannot fix a product that disappoints, which is why the product page matters too.' },
      { q: 'Should I stop offering cash on delivery?', a: 'For most Pakistani brands, no. COD is how most customers here prefer to buy. It is better to keep COD and filter orders before shipping than to lose the customers who will only pay on delivery.' },
      { q: 'Is it fair to ask for an advance?', a: 'For high-value items or customers with a history of returns, a small advance is common and most genuine buyers accept it when you explain why.' },
    ],
    sources: [],
    next: { label: 'WhatsApp COD confirmation, built into every store', href: 'https://stores.automazio.com/features/whatsapp-cod-confirmation' },
  },
  {
    slug: 'do-i-need-a-website-if-i-sell-on-instagram',
    title: 'Do I need a website if I sell on Instagram? When it pays off',
    h1: 'Do you need a website if you already sell on Instagram?',
    paint: 'need a website',
    metaDescription:
      'Not on day one. A website pays off when DMs cannot keep up, when you run ads, want to be found on Google, or need to see real profit.',
    answer:
      'Not on day one: if you are still testing products and get a handful of orders a week, Instagram DMs are enough. A website becomes worth it once DMs cannot keep up, you are running ads, you want customers to find you on Google, or you need to know your real profit, because a store takes orders, confirms them and keeps the numbers while you sleep.',
    topic: 'Getting started',
    date: '2026-12-05',
    updated: '2026-12-10',
    readMins: 4,
    inShort: [
      'Starting out with a few orders a week: Instagram alone is fine.',
      'You need a store when DMs pile up, orders get lost or customers ask for prices you already posted.',
      'Ads convert better to a product page with a checkout than to a DM.',
      'A website lets people find you on Google, and it is yours if Instagram restricts your account.',
    ],
    sections: [
      {
        h: 'When is Instagram alone enough?',
        short: 'While you are still testing what sells and get a few orders a week that you can answer quickly. At that stage a website mostly adds cost.',
        p: [
          'When you are testing what sells, Instagram is the cheapest shop there is. You post, people message, you take the order by hand. If you get a few orders a week and can answer every message quickly, a website would mostly add cost.',
        ],
      },
      {
        h: 'What are the signs you have outgrown DMs?',
        short: 'Messages go unanswered, orders get lost, you pay for ads that land in DMs, or you cannot say what you made last month.',
        list: [
          'Messages pile up and some customers buy elsewhere before you reply.',
          'You spend hours answering “price?” and “available in medium?” for things already in the post.',
          'Orders get lost between DMs, notes and a notebook.',
          'You are paying for ads and sending people to a DM instead of a checkout.',
          'You cannot say, without a day of work, how much you actually made last month.',
          'Customers ask whether you have a website before they trust you with an order.',
        ],
      },
      {
        h: 'What does a website change?',
        short: 'It takes complete orders around the clock, confirms COD orders on WhatsApp, books couriers, shows profit after returns, appears on Google, and stays yours if Instagram is restricted.',
        p: [
          'A store takes orders at 3 am with the right size, address and phone number, without anyone typing them up. It can confirm every cash-on-delivery order on WhatsApp, book the courier and show you profit after returns. It shows up when people search Google for what you sell. And it is yours: if your Instagram account is restricted or hacked, your shop and your customer list are still there.',
          'Instagram stays your best place to be seen. The website is where those people buy.',
        ],
      },
      {
        h: 'How much does it cost to get one?',
        short: 'Renting on Shopify typically runs about Rs 10,000–13,000 a month for a Pakistani COD brand. A store you own is a one-time price with no monthly platform fee.',
        p: [
          'You can rent a store on a platform such as Shopify for a monthly fee plus apps, or have one built that you own outright for a one-time price. For Pakistani COD brands, the monthly route typically costs around Rs 10,000–13,000 a month; an owned store has no monthly platform fee. The right choice depends on how long you plan to sell and how much you want to manage yourself.',
        ],
      },
    ],
    faqs: [
      { q: 'Will a website replace my Instagram?', a: 'No. Instagram is where people discover you; the website is where they order without waiting for a reply. Most brands link the two and keep posting as before.' },
      { q: 'Can my website show my Instagram products?', a: 'Products are added to the store separately, with prices, sizes and stock, so customers can order directly. Your Instagram posts can link straight to each product.' },
    ],
    sources: [],
    next: { label: 'See what an owned store includes', href: 'https://stores.automazio.com/features' },
  },
  {
    slug: 'shopify-vs-woocommerce-vs-custom-store-pakistan',
    title: 'Shopify vs WooCommerce vs custom store in Pakistan (2027)',
    h1: 'Shopify, WooCommerce or your own store: which fits a Pakistani brand?',
    paint: 'your own store',
    metaDescription:
      'Shopify bills monthly in dollars plus apps. WooCommerce is a free plugin, but you run hosting and updates. A custom store has no platform fee. How to choose.',
    answer:
      'Shopify is the fastest way to start, but you pay a monthly plan in US dollars plus apps for as long as you sell. WooCommerce is free software, but you pay for hosting and extensions and you are responsible for updates and security. A custom store costs the most upfront but has no platform fee and is built around cash on delivery.',
    topic: 'Choosing a platform',
    date: '2026-12-05',
    updated: '2026-12-10',
    readMins: 6,
    inShort: [
      'Shopify: quickest to launch, monthly fee in dollars, COD features come from paid apps.',
      'WooCommerce: the plugin is free, but hosting, extensions, updates and security are on you.',
      'Custom store: highest upfront price, no monthly platform fee, COD and couriers built in.',
      'Pick by how long you plan to sell, who will maintain it, and how much of your business is cash on delivery.',
    ],
    sections: [
      {
        h: 'What is the real difference between the three?',
        short: 'Who owns the platform, who maintains it, and how you pay: Shopify is rented monthly, WooCommerce is free software you maintain, and a custom store is bought once.',
        p: [
          'All three can sell products online. The difference is who owns the platform, who maintains it, and how you pay for it.',
        ],
        table: {
          caption: 'Shopify vs WooCommerce vs a custom store, side by side',
          head: ['', 'Shopify', 'WooCommerce', 'Custom store'],
          rows: [
            ['How you pay', 'Monthly plan in US dollars, plus apps', 'Free plugin; you pay hosting, domain and paid extensions', 'One-time build price; hosting and domain'],
            ['Time to launch', 'A day if you set it up yourself', 'Days to weeks, depending on the theme and plugins', 'Usually a few weeks'],
            ['Who maintains it', 'Shopify', 'You or your developer: WordPress, plugin and security updates', 'Whoever built it, under a care plan or one-off fixes'],
            ['COD confirmation and couriers', 'Through third-party apps', 'Through plugins, quality varies', 'Built in for your couriers'],
            ['Can you move away?', 'Products export to CSV; the theme and apps stay behind', 'Yes, you own the files and database', 'Yes, you own the code and data'],
          ],
          note: 'Shopify facts from shopify.com/pricing and Shopify Help. WooCommerce facts from woocommerce.com. Custom store details describe how Automazio builds stores; other builders differ.',
        },
      },
      {
        h: 'When is Shopify the right choice?',
        short: 'When you want to launch this week without a developer, are still testing whether a product sells, or sell mostly abroad.',
        p: [
          'The monthly bill buys speed and a big app store. For a Pakistani COD brand, budget for the plan and the confirmation and courier apps together; we break that down in our post on what Shopify costs each month in PKR.',
        ],
      },
      {
        h: 'When is WooCommerce the right choice?',
        short: 'When you already run WordPress and someone will keep WordPress, the theme and every plugin updated.',
        p: [
          'The plugin itself is free. The costs are hosting that can handle traffic on sale days, any paid extensions, and the time spent on updates and fixing conflicts between plugins. A WooCommerce store that nobody updates is a common target for hacks.',
        ],
      },
      {
        h: 'When is a custom store the right choice?',
        short: 'When the business already works and you plan to sell for years: you pay once for the build, then only for hosting and the domain.',
        p: [
          'You pay once for the build, then only for hosting and the domain. It can be shaped around how Pakistan buys: WhatsApp order confirmation, courier booking and profit after returns are part of the store, not separate subscriptions.',
          'The trade-off is the upfront price and relying on a developer for bigger changes. Ask any builder who owns the code, what happens if they disappear, and what a change costs after launch.',
        ],
      },
      {
        h: 'How do you decide quickly?',
        short: 'Testing an idea: Shopify. Already on WordPress with technical help: WooCommerce. Selling steadily on COD and tired of monthly app bills: your own store.',
        list: [
          'Testing an idea for the first few months: Shopify, or even Instagram and WhatsApp alone.',
          'Already on WordPress with someone technical in the team: WooCommerce.',
          'Selling steadily, mostly cash on delivery, and tired of monthly app bills: your own custom store.',
        ],
      },
    ],
    faqs: [
      { q: 'Is WooCommerce really free?', a: 'The WooCommerce plugin is free to download and use. You still pay for hosting, a domain and any paid extensions, and someone has to keep WordPress and the plugins updated.' },
      { q: 'Can I move from Shopify to WooCommerce or a custom store later?', a: 'Yes. Shopify lets you export products as a CSV file, though images are not included in the file. Plan URL redirects so Google sends old links to the new pages.' },
      { q: 'Which is best for cash on delivery in Pakistan?', a: 'All three can take COD orders. The difference is how confirmation and courier booking work: apps on Shopify, plugins on WooCommerce, or built into a custom store.' },
    ],
    sources: [
      { label: 'Shopify pricing', url: 'https://www.shopify.com/pricing' },
      { label: 'Shopify Help: exporting products', url: 'https://help.shopify.com/en/manual/products/import-export/export-products' },
      { label: 'WooCommerce (official site)', url: 'https://woocommerce.com/' },
      { label: 'WooCommerce Marketplace: extensions', url: 'https://woocommerce.com/products/' },
    ],
    next: { label: 'What Shopify really costs each month, in PKR', href: '/blog/shopify-cost-per-month-pakistan' },
  },
  {
    slug: 'move-from-shopify-without-losing-seo',
    title: 'Move from Shopify without losing Google rankings (2027 guide)',
    h1: 'How do you leave Shopify without losing your Google rankings?',
    paint: 'without losing',
    metaDescription:
      'Map every old Shopify URL to its new page, set up 301 redirects, keep your domain and resubmit your sitemap. Done in that order, rankings hold.',
    answer:
      'To move from Shopify without losing rankings, keep the same domain, map every old Shopify URL, such as /products/ and /collections/ pages, to its new page, and send each one there with a permanent (301) redirect. Then submit the new sitemap in Google Search Console and keep the redirects for at least 180 days, as Google advises, and longer if they still get traffic.',
    topic: 'Store migration',
    date: '2026-12-05',
    updated: '2026-12-10',
    readMins: 6,
    inShort: [
      'Keep your domain. Moving the store is easier than moving the store and the domain at once.',
      'List every old URL (products, collections, pages, blog posts) and pick its new address.',
      'Use permanent 301 redirects; Google says they don’t lose PageRank.',
      'Resubmit the sitemap and keep redirects for at least 180 days.',
    ],
    sections: [
      {
        h: 'Why do stores lose rankings when they leave Shopify?',
        short: 'Because Shopify’s fixed URLs, like /products/name, change on a new store. If the old links break, Google sees missing pages and the rankings built on them fade.',
        p: [
          'Shopify uses fixed URL patterns: products live at /products/name, collections at /collections/name, pages at /pages/name and blog posts at /blogs/news/name. A new store usually uses different paths. If those old links stop working, Google sees broken pages, the links other sites gave you point nowhere, and the rankings built on those URLs fade.',
          'The fix is not complicated, but it has to be done before the switch, not after.',
        ],
      },
      {
        h: 'How do you move, step by step?',
        short: 'Export your data, list every old URL, map each to its new page, add one-hop 301 redirects, switch the domain, then submit the new sitemap to Google.',
        list: [
          'Export your data. In the Shopify admin, go to Products and click Export to get a CSV. Images are not inside the CSV, so download or re-link them separately. Export customers and orders too if you need the history.',
          'Make a URL list. Take every URL from your Shopify sitemap (yourdomain.com/sitemap.xml) and from Search Console’s Pages report. Put them in a sheet.',
          'Map each old URL to a new one. Products to the same product, collections to the same category, old pages to their closest match. Avoid sending everything to the homepage.',
          'Keep titles and text close. Product names, descriptions and page titles that ranked should move across mostly unchanged at first.',
          'Add the redirects on the new store. Each old path returns a permanent 301 redirect to its new address in one hop, not a chain.',
          'Switch the domain. Point the domain’s DNS to the new store, then test a sample of old URLs and check each lands on the right page.',
          'Tell Google. Submit the new sitemap in Search Console and use URL Inspection on your most important pages.',
        ],
      },
      {
        h: 'How long should the redirects stay?',
        short: 'At least 180 days, as Google advises, and in practice for as long as you own the domain. They cost nothing to keep.',
        p: [
          'That is Google’s guidance for site moves, and it applies for as long as Google Search still sends visitors to the old URLs. Keeping them longer does no harm.',
        ],
      },
      {
        h: 'What should you check in the first month?',
        short: 'Watch Search Console for new 404 pages and a steady fall in clicks, and update product links in your ads and Instagram bio.',
        list: [
          'Search Console, Pages report: watch for a jump in “Not found (404)” pages and add redirects for any you missed.',
          'Search Console, Performance: clicks may wobble for a few weeks while Google recrawls. A steady fall after a month means something is wrong.',
          'Your ads and Instagram links: update product links in Meta ads, your bio and saved replies so they skip the redirect.',
        ],
      },
    ],
    faqs: [
      { q: 'Will I lose my Google rankings if I leave Shopify?', a: 'Not if every old URL redirects permanently to the matching new page and you keep the same domain. Google says 301 redirects don’t cause a loss in PageRank. Rankings can move a little for a few weeks while Google recrawls.' },
      { q: 'Do I need to cancel Shopify before moving?', a: 'Keep Shopify running until the new store is live and the domain points to it, so you never have a gap. Cancel after you have checked orders and redirects on the new store.' },
      { q: 'Can I keep my .pk or .com domain?', a: 'Yes. The domain is yours, not Shopify’s, unless you bought it through Shopify, in which case you can transfer it out. You only change where it points.' },
    ],
    sources: [
      { label: 'Google Search Central: Site moves with URL changes', url: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes' },
      { label: 'Google Search Central: Redirects and Google Search', url: 'https://developers.google.com/search/docs/crawling-indexing/301-redirects' },
      { label: 'Google Search Console Help: Change of Address tool', url: 'https://support.google.com/webmasters/answer/9370220' },
      { label: 'Shopify Help: exporting products', url: 'https://help.shopify.com/en/manual/products/import-export/export-products' },
    ],
    next: { label: 'Shopify vs your own store: the full comparison', href: 'https://stores.automazio.com/shopify-alternative-pakistan' },
  },
  {
    slug: 'meta-pixel-conversions-api-setup',
    title: 'Meta Pixel and Conversions API set-up for Pakistani stores (2027)',
    h1: 'What should a proper Meta Pixel and Conversions API set-up include?',
    paint: 'proper',
    metaDescription:
      'A proper Meta ads set-up sends each order or lead from both the browser Pixel and your server (Conversions API), with a shared event ID so Meta counts it once.',
    answer:
      'A proper Meta ads set-up sends every lead or order to Meta twice: once from the visitor’s browser through the Meta Pixel and once from your server through the Conversions API, with the same event ID so Meta counts it only once. That gives Meta more complete data to find buyers, even when browsers block tracking. For COD stores, report Purchase only after the order is confirmed.',
    topic: 'Meta ads',
    date: '2026-12-05',
    updated: '2026-12-10',
    readMins: 6,
    inShort: [
      'Pixel: code in the browser that reports what visitors do on your site.',
      'Conversions API: your server reports the same events directly to Meta.',
      'Use both, with a matching event_id and event name, so each event is counted once.',
      'For COD brands, what you report as a Purchase, and when, decides what Meta learns to find.',
    ],
    sections: [
      {
        h: 'What are the Pixel and the Conversions API?',
        short: 'The Pixel reports actions from the visitor’s browser. The Conversions API reports the same actions from your server, where ad blockers and privacy settings cannot stop them.',
        p: [
          'The Meta Pixel is a small piece of code on your website. When someone views a product, adds to cart or places an order, it tells Meta from the visitor’s browser. Ad blockers, privacy settings and slow connections stop some of these signals from arriving.',
          'The Conversions API sends the same events from your server straight to Meta. Meta describes it as a way to send web, app and offline events through one connection. Because it does not depend on the browser, it fills the gaps the Pixel leaves.',
        ],
      },
      {
        h: 'Why use both, and how is double counting avoided?',
        short: 'Meta recommends both because each catches events the other misses. Sending the same event ID from both lets Meta keep only one copy of each order.',
        p: [
          'Meta recommends sending events from both. To stop one order being counted twice, both sides send the same event name and the same ID: the Pixel’s eventID must match the server’s event_id. Meta suggests using something unique like the order number. If they match, Meta keeps one copy.',
        ],
      },
      {
        h: 'Which events should a Pakistani store send?',
        short: 'ViewContent, AddToCart, InitiateCheckout and Purchase for a store, plus Lead if you collect enquiries through a form.',
        table: {
          caption: 'Standard Meta events a typical online store sends',
          head: ['Event', 'When it fires', 'Why it matters'],
          rows: [
            ['ViewContent', 'A product page is opened', 'Builds audiences of people interested in a product'],
            ['AddToCart', 'An item is added to the cart', 'Shows buying intent for retargeting'],
            ['InitiateCheckout', 'Checkout starts', 'Finds people who almost bought'],
            ['Purchase', 'An order is placed (or confirmed)', 'The signal Meta optimises sales campaigns for'],
            ['Lead', 'A form is submitted', 'The signal for lead campaigns'],
          ],
          note: 'Event names are Meta’s standard events. Which ones you need depends on the campaign.',
        },
      },
      {
        h: 'The COD question: when is it really a purchase?',
        short: 'Only once the order is confirmed. Reporting every placed COD order as a Purchase teaches Meta to find people who order, not people who pay.',
        p: [
          'With cash on delivery, a placed order is not money in hand. Some orders are fake, some are refused at the door. If every placed order is reported as a Purchase, Meta learns to find people who place orders, including the ones who never pay.',
          'One option is to report Purchase only when the customer confirms the order. For that to work, the browser Pixel must not send Purchase at checkout; it sends an earlier event such as InitiateCheckout instead, and your server sends Purchase through the Conversions API once the order is confirmed. Deduplication only removes copies of the same event, so if the Pixel still fires Purchase at checkout, every placed order still counts. Whichever you choose, keep it consistent so results can be compared week to week.',
        ],
      },
      {
        h: 'What does a complete set-up include?',
        short: 'The Pixel and Conversions API sending the same events with matching IDs, a verified domain, hashed customer details, and a check in Events Manager that it all arrives.',
        list: [
          'Pixel installed on every page, with the standard events above.',
          'Conversions API sending the same events from the server, with matching event IDs.',
          'Your domain verified in Meta Business Manager.',
          'Customer details such as phone and email sent in hashed form, which Meta uses to match events to people.',
          'A check in Events Manager that events arrive, are deduplicated and have a good match quality.',
        ],
      },
    ],
    faqs: [
      { q: 'Do I need the Conversions API if I already have the Pixel?', a: 'It is strongly recommended. The Pixel misses events when browsers block it; the Conversions API sends them from your server so Meta sees more of your real orders.' },
      { q: 'Will using both count my sales twice?', a: 'Not if both send the same event name and the same event ID, such as the order number. Meta uses that pair to keep one copy. If you only want confirmed COD orders counted as purchases, send Purchase from the server alone, after confirmation.' },
      { q: 'Does Shopify or a custom store support the Conversions API?', a: 'Both can. Shopify does it through Meta’s sales channel app; a custom store sends events from its own server, which also lets you choose when an order counts as a purchase.' },
    ],
    sources: [
      { label: 'Meta for Developers: Conversions API', url: 'https://developers.facebook.com/docs/marketing-api/conversions-api' },
      { label: 'Meta for Developers: Handling duplicate Pixel and Conversions API events', url: 'https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events' },
      { label: 'Meta for Developers: Conversions API best practices', url: 'https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices' },
      { label: 'Meta for Developers: Server event parameters', url: 'https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/server-event' },
    ],
    next: { label: 'How to cut COD returns in Pakistan', href: '/blog/reduce-cod-returns-pakistan' },
  },
  {
    slug: 'get-business-on-google-maps-pakistan',
    title: 'How to get your business on Google Maps in Pakistan (2027)',
    h1: 'How do you get your business on Google Maps in Pakistan?',
    paint: 'on Google Maps',
    metaDescription:
      'Create a free Google Business Profile, choose the right category, set a storefront or service area, verify it, then add photos, services and reviews.',
    answer:
      'To get your business on Google Maps, create a free Google Business Profile at business.google.com, choose your main category, add your address or service area, and verify that you own the business by the method Google offers, such as a video, a phone code or a postcard. Once verified, add photos, services and opening hours, and ask customers for reviews.',
    topic: 'Local search',
    date: '2026-12-05',
    updated: '2026-12-10',
    readMins: 5,
    inShort: [
      'A Google Business Profile is free and puts you on Maps and in local search.',
      'If customers don’t visit your address, set a service area and hide the address.',
      'Google only shows the profile after verification.',
      'Use the same name, phone and website everywhere you are listed.',
    ],
    sections: [
      {
        h: 'What are the steps to get on Google Maps?',
        short: 'Sign in at business.google.com, find or add your business, pick a main category, set your address or service area, add phone and website, then verify.',
        list: [
          'Go to business.google.com and sign in with the Google account you want to manage the business from. Use a business account you will keep, not a staff member’s personal one.',
          'Search for your business name. If it already exists, claim it; if not, add it.',
          'Pick the primary category that best describes what you do, such as “Clothing store” or “Website designer”. You can add more categories later.',
          'Choose how customers reach you: a shop they visit, a service area you travel or deliver to, or both.',
          'Add your phone number and website.',
          'Verify. Google offers the methods available for your business, such as a video recording, a phone or email code, or a postcard. Follow the one it shows.',
        ],
      },
      {
        h: 'Shop or service area: which should you choose?',
        short: 'If customers don’t come to your address, choose a service area and hide the address. You can list up to 20 areas within about two hours’ drive.',
        p: [
          'Google calls this a service-area business. You can list up to 20 areas by city or postcode, and Google asks that they stay within roughly two hours’ drive of your base.',
          'If customers come to you, keep the address visible. A business that does both can show its address and a service area. Google’s guidelines say a business without permanent signage at the address should not list itself as a storefront.',
        ],
      },
      {
        h: 'What should you add once it is verified?',
        short: 'Opening hours, real photos, your services or products, a plain description of what you do and where, and reviews you reply to.',
        list: [
          'Opening hours, including Fridays and holidays if they differ.',
          'Real photos: the shop, products, the team, finished work. Not stock images.',
          'Your services or products with short descriptions.',
          'A business description that says plainly what you do and where.',
          'Reviews: ask happy customers directly and reply to every review, good or bad.',
        ],
      },
      {
        h: 'What gets a profile suspended?',
        short: 'Business names stuffed with keywords or cities, virtual offices or addresses you don’t use, and more than one profile for the same business at one location.',
        p: [
          'Google’s guidelines are strict. Keep the business name exactly as it appears on your signage and documents, with no keywords or city names added. Don’t list a virtual office or an address you don’t use. Don’t create more than one profile for the same business at the same location.',
        ],
      },
    ],
    faqs: [
      { q: 'Is a Google Business Profile free?', a: 'Yes. Creating and managing a Business Profile costs nothing.' },
      { q: 'Can an online-only business get on Google Maps?', a: 'Only if it meets customers in person, at its address or at theirs, for example by delivering. A purely online business with no in-person contact isn’t eligible for a Business Profile.' },
      { q: 'How long does verification take?', a: 'It depends on the method Google offers. Video and code methods can be quick; reviews of the submission can take a few days. Google shows the status in the profile.' },
    ],
    sources: [
      { label: 'Google Business Profile Help: Add or claim your Business Profile', url: 'https://support.google.com/business/answer/2911778' },
      { label: 'Google Business Profile Help: Manage your service areas', url: 'https://support.google.com/business/answer/9157481' },
      { label: 'Google Business Profile Help: Guidelines for representing your business', url: 'https://support.google.com/business/answer/3038177' },
      { label: 'Google Business Profile Help: Verify your business', url: 'https://support.google.com/business/answer/7107242' },
    ],
    next: { label: 'Do you need a website if you sell on Instagram?', href: '/blog/do-i-need-a-website-if-i-sell-on-instagram' },
  },
  {
    slug: 'pk-vs-com-domain-pakistan',
    title: '.pk or .com for a Pakistani business? Costs compared (2027)',
    h1: '.pk or .com: which domain should your business use?',
    paint: '.pk or .com',
    metaDescription:
      'A .pk domain tells Google you serve Pakistan. A .com is better if you sell abroad. How to choose, with current prices and the catches.',
    answer:
      'Choose .pk (or .com.pk) if you mainly sell inside Pakistan: it costs Rs 2,100 a year from PKNIC, billed two years at a time, and Google treats a country domain as a strong sign that you target Pakistan. Choose .com if you sell abroad or plan to, and register both if you can so no one else takes the other.',
    topic: 'Domains',
    date: '2026-12-05',
    updated: '2026-12-10',
    readMins: 4,
    inShort: [
      '.pk domains: Rs 2,100 a year from PKNIC (since 1 August 2026), billed for two years.',
      'Google reads a .pk domain as a strong signal you target Pakistan.',
      '.com is neutral and better if you sell abroad.',
      'Check renewal prices, not just the first-year offer.',
    ],
    sections: [
      {
        h: 'How much does each cost?',
        short: '.pk and .com.pk cost Rs 2,100 a year from PKNIC, charged two years at a time. A .com varies by registrar, so compare the renewal price, not the first year.',
        table: {
          caption: 'Domain costs for a Pakistani business, December 2026',
          head: ['Domain', 'Price', 'Notes'],
          rows: [
            ['.pk / .com.pk', 'Rs 2,100 a year', 'PKNIC price for registrants in Pakistan since 1 August 2026; charged two years at a time (Rs 4,200), up to ten years'],
            ['.pk (registrant abroad)', '$15.99 a year', 'PKNIC price for registrants outside Pakistan'],
            ['.com', 'Varies by registrar', 'Often cheap in the first year; compare the renewal price'],
          ],
          note: 'PKNIC prices from pknic.net.pk, 5 December 2026. Resellers may charge more than PKNIC for the same .pk domain.',
        },
      },
      {
        h: 'Does a .pk domain help with Google?',
        short: 'Yes, for Pakistan. Google treats a country domain like .pk as a strong sign that a site is meant for users there; a .com is treated as global.',
        p: [
          'Google’s guidance for sites that target specific countries says this. For a brand that only delivers inside Pakistan, that is useful. A .com is treated as global, so Google relies on other signals, like your content, language and links, to decide where to show it.',
          'The domain is one signal among many. A good .com site that clearly serves Pakistan can rank well here too.',
        ],
      },
      {
        h: 'Which should you pick?',
        short: '.pk or .com.pk if you sell only inside Pakistan, .com if you sell abroad or plan to, and both if the budget allows.',
        list: [
          'Selling only inside Pakistan, with cash on delivery: .pk or .com.pk.',
          'Selling abroad now or soon, or building a brand beyond Pakistan: .com.',
          'If the budget allows, register both and point one to the other, so a competitor can’t take your name.',
        ],
      },
      {
        h: 'What should you watch out for?',
        short: 'Register the domain in your own name, keep the login, and turn on auto-renew. An expired domain takes your website and email down with it.',
        list: [
          'Register the domain in your own name and keep the login. Many businesses lose their domain because a developer or reseller registered it in theirs.',
          'Turn on auto-renew, or set a reminder. When a domain expires, your website and email stop working.',
          'PKNIC itself does not provide hosting or email; you add those separately.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the difference between .pk and .com.pk?', a: 'Both are Pakistani domains from PKNIC at the same price. .pk is shorter; .com.pk signals a commercial business. Pick the one that is available and easiest for customers to remember.' },
      { q: 'Can I buy a .pk domain directly from PKNIC?', a: 'Yes. PKNIC sells .pk domains directly on pknic.net.pk, and also through authorised resellers who may bundle hosting.' },
      { q: 'Can I change from .pk to .com later?', a: 'Yes, with permanent redirects from every old page to the new domain and a Change of Address in Google Search Console, so you keep your rankings.' },
    ],
    sources: [
      { label: 'PKNIC: .pk domain pricing and FAQ', url: 'https://pknic.net.pk/' },
      { label: 'Google Search Central: Managing multi-regional and multilingual sites', url: 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites' },
      { label: 'Google Search Console Help: Change of Address tool', url: 'https://support.google.com/webmasters/answer/9370220' },
    ],
    next: { label: 'Leaving Shopify without losing your rankings', href: '/blog/move-from-shopify-without-losing-seo' },
  },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
