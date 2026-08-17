export const agency = {
  name: "VapePuffs Commerce Studio",
  short: "Commerce Studio",
  promise: "We build eCommerce stores that outsell the template you are on now.",
  intro:
    "We run our own store — the one you were just browsing. Every pattern we sell you has been tested against our own P&L first, which is a slightly unusual position for an agency to be in and the reason our advice tends to be shorter than most.",
  email: "vapesquadebay@gmail.com",
  phone: "07448 433049",
  calendly: "https://cal.example/vapepuffs-studio",
  addressLine: "Subunit 5, 10-16 Harris St, Manchester M8 8EG",
};

export const agencyStats = [
  { value: "£94m", label: "Client GMV processed in 2025" },
  { value: "38%", label: "Median lift in conversion rate at 6 months" },
  { value: "11 wks", label: "Average time from kickoff to launch" },
  { value: "62", label: "Storefronts shipped since 2019" },
];

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  timeline: string;
  from: string;
  icon: "build" | "migrate" | "cro" | "brand" | "headless" | "growth";
};

export const services: Service[] = [
  {
    slug: "storefront-build",
    title: "Storefront Build",
    tagline: "A new store, from empty repo to first order.",
    description:
      "A complete commerce build: information architecture, design system, storefront, checkout, CMS and the analytics to tell you whether any of it worked. We build on Next.js against a commerce backend of your choosing — Shopify, Commerce Layer, Medusa or your own API — and you own the repository from day one.",
    deliverables: [
      "Discovery workshop and merchandising audit",
      "Full design system in Figma, handed over with tokens",
      "Next.js storefront with ISR, edge caching and a sub-2s LCP target",
      "Checkout integration and payment provider setup",
      "CMS configuration and editor training for your team",
      "Analytics, consent management and server-side event tracking",
    ],
    timeline: "10 – 14 weeks",
    from: "£48,000",
    icon: "build",
  },
  {
    slug: "replatform",
    title: "Replatform & Migration",
    tagline: "Move platforms without losing a decade of SEO.",
    description:
      "The technical half of a migration is the easy half. The hard half is moving 4,000 URLs, a review corpus, a loyalty ledger and eleven years of accumulated Google trust without a traffic cliff. We have done this fourteen times and we have never taken a client backwards on organic revenue.",
    deliverables: [
      "Full URL inventory and redirect map, tested before cutover",
      "Catalogue, customer and order history migration with reconciliation",
      "Structured data and metadata parity audit",
      "Staged cutover plan with a documented rollback",
      "Post-launch monitoring for 30 days, included",
    ],
    timeline: "8 – 16 weeks",
    from: "£36,000",
    icon: "migrate",
  },
  {
    slug: "conversion-optimisation",
    title: "Conversion Optimisation",
    tagline: "A testing programme with statistics you can defend.",
    description:
      "Most CRO engagements are a list of best practices applied without measurement. Ours is a running experiment programme: a prioritised hypothesis backlog, properly powered tests, and a quarterly readout that includes the tests that lost. We will tell you when an idea did not work, which is most of them.",
    deliverables: [
      "Analytics audit and event model rebuild",
      "Qualitative research: session review, on-site polling, five user sessions per month",
      "Prioritised hypothesis backlog scored on impact, confidence and effort",
      "Two to four properly powered tests per month, built and shipped by us",
      "Quarterly readout with wins, losses and revenue attribution",
    ],
    timeline: "6-month minimum engagement",
    from: "£7,500 / month",
    icon: "cro",
  },
  {
    slug: "brand-and-design",
    title: "Brand & Design Systems",
    tagline: "An identity that survives contact with a product grid.",
    description:
      "Brand work that is built for commerce rather than for a case study. We design the identity alongside the components it will live inside, so the thing you sign off is the thing that ships — not a mood board that a developer then has to reinterpret at 2am.",
    deliverables: [
      "Brand strategy and positioning workshop",
      "Visual identity: logotype, palette, typography, photographic direction",
      "Commerce-first design system with 60+ components",
      "Packaging and unboxing design",
      "Brand guidelines delivered as a live site, not a PDF",
    ],
    timeline: "6 – 10 weeks",
    from: "£28,000",
    icon: "brand",
  },
  {
    slug: "headless-architecture",
    title: "Headless Architecture",
    tagline: "For catalogues, markets and rules that outgrew the platform.",
    description:
      "When you are running six locales, three price books and a B2B portal off the same catalogue, a monolith starts costing more than it saves. We design and build composable architectures — and, just as often, we talk clients out of needing one, because the honest answer is that most stores under £5m should stay where they are.",
    deliverables: [
      "Architecture review and a written build-versus-buy recommendation",
      "Service and data model design",
      "Storefront BFF layer with caching and observability",
      "Integration layer for ERP, PIM, OMS and search",
      "Runbooks and a knowledge transfer programme for your engineers",
    ],
    timeline: "12 – 24 weeks",
    from: "£85,000",
    icon: "headless",
  },
  {
    slug: "retention-growth",
    title: "Retention & Lifecycle",
    tagline: "Own the second order, and the ninth.",
    description:
      "Acquisition costs what it costs. The controllable variable is what happens after the first order — and for consumable categories it is the whole business. We build the lifecycle programme, the replenishment logic behind it and the cohort reporting that proves it is working.",
    deliverables: [
      "Cohort and repeat-rate analysis of your existing base",
      "Lifecycle programme design across email, SMS and on-site",
      "Replenishment timing built from real consumption data",
      "Subscription mechanics and pricing design",
      "Monthly cohort reporting delivered to your leadership team",
    ],
    timeline: "3-month build, then retained",
    from: "£6,000 / month",
    icon: "growth",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export type CaseStudy = {
  slug: string;
  client: string;
  sector: string;
  headline: string;
  summary: string;
  year: string;
  hue: number;
  services: string[];
  challenge: string;
  approach: string[];
  results: { value: string; label: string }[];
  quote: { text: string; author: string; role: string; initials: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "northbank-coffee",
    client: "Northbank Coffee",
    sector: "Speciality coffee subscription",
    headline: "A subscription rebuild that lifted 12-month retention by 41%",
    summary:
      "Northbank had 14,000 subscribers and a churn problem nobody could see because their reporting averaged across cohorts. We rebuilt the subscription mechanics and the reporting underneath them.",
    year: "2025",
    hue: 28,
    services: ["Storefront Build", "Retention & Lifecycle"],
    challenge:
      "Subscribers were churning hardest in months two and three, but blended reporting hid it behind steady new-customer growth. The subscription flow also forced a fixed fortnightly cadence on a product whose consumption rate varied enormously between customers.",
    approach: [
      "Rebuilt cohort reporting from the order table up, exposing the month-two cliff for the first time",
      "Replaced fixed cadence with a customer-set schedule plus a one-tap 'skip this one' in every dispatch email",
      "Introduced a taste-profile onboarding that routes new subscribers to a roast they are likely to keep",
      "Rebuilt the storefront on Next.js, cutting LCP from 4.1s to 1.6s on mobile",
    ],
    results: [
      { value: "+41%", label: "12-month retention" },
      { value: "−58%", label: "Month-two churn" },
      { value: "1.6s", label: "Mobile LCP, from 4.1s" },
      { value: "+27%", label: "Revenue per subscriber" },
    ],
    quote: {
      text: "They spent the first three weeks telling us our reporting was wrong rather than selling us a redesign. That was uncomfortable and completely correct.",
      author: "Sarah Whitlock",
      role: "Founder, Northbank Coffee",
      initials: "SW",
    },
  },
  {
    slug: "atlas-outdoor",
    client: "Atlas Outdoor",
    sector: "Technical outdoor equipment",
    headline: "Replatformed 9,400 SKUs with zero organic traffic loss",
    summary:
      "A fourteen-year-old Magento 1 store carrying serious domain authority. The brief was to modernise without touching the thing that made them money.",
    year: "2024",
    hue: 152,
    services: ["Replatform & Migration", "Headless Architecture"],
    challenge:
      "Atlas ranked in the top three for a large set of high-intent terms and had been quoted a six-month traffic recovery by two other agencies as an acceptable cost of migration. They did not accept it, and neither did we.",
    approach: [
      "Built a URL inventory of 41,000 live paths and mapped every one before a line of storefront code was written",
      "Ran a shadow crawl of the new site against the old for six weeks pre-launch, diffing metadata and structured data page by page",
      "Migrated 62,000 product reviews with their original timestamps and structured data intact",
      "Cut over region by region across three weekends with a tested rollback at each stage",
    ],
    results: [
      { value: "0%", label: "Organic traffic lost" },
      { value: "+19%", label: "Organic revenue at 6 months" },
      { value: "41,000", label: "URLs mapped and redirected" },
      { value: "3", label: "Weekend cutovers, no rollback used" },
    ],
    quote: {
      text: "Two agencies told us a traffic dip was unavoidable. VapePuffs told us it was avoidable and then avoided it. We watched the dashboards all weekend for nothing.",
      author: "Tom Beresford",
      role: "eCommerce Director, Atlas Outdoor",
      initials: "TB",
    },
  },
  {
    slug: "maison-lune",
    client: "Maison Lune",
    sector: "Fragrance & beauty",
    headline: "A brand and storefront rebuild that doubled AOV",
    summary:
      "Maison Lune sold beautiful products through an interface that undersold them. We rebuilt the identity and the store together rather than in sequence.",
    year: "2025",
    hue: 320,
    services: ["Brand & Design Systems", "Storefront Build"],
    challenge:
      "The brand read as premium in print and as a generic template online. Discovery was a flat grid of 140 fragrances with no way to navigate by anything a customer actually thinks in — occasion, intensity, note family.",
    approach: [
      "Rebuilt the identity with the component library, so brand decisions were tested inside real product layouts from week two",
      "Designed a scent-finder that navigates by note family and intensity, now used by 34% of sessions",
      "Introduced sampling bundles as a first-purchase path, converting browsers who would not commit to a £120 bottle",
      "Rebuilt PDPs around notes, longevity and provenance rather than a specification table",
    ],
    results: [
      { value: "×2.1", label: "Average order value" },
      { value: "34%", label: "Of sessions use the scent finder" },
      { value: "+63%", label: "First-time conversion rate" },
      { value: "£4.10", label: "Blended CAC, from £11.80" },
    ],
    quote: {
      text: "The scent finder is now the most valuable page on our site and it was not in the brief. They found it in research and argued for it.",
      author: "Camille Roux",
      role: "Managing Director, Maison Lune",
      initials: "CR",
    },
  },
  {
    slug: "grid-supply",
    client: "Grid Supply Co.",
    sector: "B2B industrial fasteners",
    headline: "A B2B portal that took 71% of orders off the phone",
    summary:
      "Eleven thousand trade accounts, contract pricing per customer, and an order process that ran through three people and a fax machine.",
    year: "2024",
    hue: 210,
    services: ["Headless Architecture", "Storefront Build"],
    challenge:
      "Every trade customer had negotiated pricing held in an ERP that predated the web. Any self-serve portal had to reflect that pricing exactly, in real time, or the sales team would never trust it enough to point customers at it.",
    approach: [
      "Built a BFF layer that resolves contract pricing per account at request time with a 40ms budget",
      "Reproduced the ERP's quantity-break logic in a test suite of 2,400 cases before building any interface",
      "Designed a reorder flow around the customer's own part numbers rather than Grid's SKUs",
      "Rolled out to 200 accounts as a pilot before opening it to the full base",
    ],
    results: [
      { value: "71%", label: "Of orders now self-serve" },
      { value: "−4.5 FTE", label: "Redeployed from order entry" },
      { value: "40ms", label: "Contract price resolution, p95" },
      { value: "2,400", label: "Pricing test cases passing" },
    ],
    quote: {
      text: "Our sales team spent twenty years believing the portal would get pricing wrong. Six months in, they are the ones telling customers to use it.",
      author: "Alan Deakin",
      role: "Operations Director, Grid Supply Co.",
      initials: "AD",
    },
  },
  {
    slug: "verdant-home",
    client: "Verdant Home",
    sector: "Houseplants & garden",
    headline: "Cut returns by a third with better product content",
    summary:
      "Live plants are the hardest thing in ecommerce to photograph honestly. Verdant's return rate was eating their margin.",
    year: "2026",
    hue: 130,
    services: ["Conversion Optimisation", "Brand & Design Systems"],
    challenge:
      "Returns were running at 18%, and analysis of the reasons showed the overwhelming majority were 'smaller than expected' or 'looks different to the photo' — a content problem being treated as a logistics problem.",
    approach: [
      "Reshot the top 200 SKUs with a consistent scale reference in every image",
      "Added a size comparator showing each plant against a standard mug, a door and a person",
      "Rewrote descriptions to state expected variation explicitly, including the unflattering parts",
      "Tested a pre-purchase care-difficulty filter which reduced returns on hard-to-keep species",
    ],
    results: [
      { value: "−34%", label: "Return rate" },
      { value: "+8.2pt", label: "Contribution margin" },
      { value: "+22%", label: "Conversion on reshot SKUs" },
      { value: "4.7★", label: "Review average, from 4.1★" },
    ],
    quote: {
      text: "They fixed a logistics number with photography and copy. Our warehouse team still finds that funny.",
      author: "Priti Shah",
      role: "Founder, Verdant Home",
      initials: "PS",
    },
  },
  {
    slug: "kilnwork-ceramics",
    client: "Kilnwork Ceramics",
    sector: "Handmade homeware",
    headline: "From Instagram DMs to £2.1m in eighteen months",
    summary:
      "A studio taking orders through direct messages, at the point where that had become the constraint on the business.",
    year: "2025",
    hue: 42,
    services: ["Storefront Build", "Retention & Lifecycle"],
    challenge:
      "Kilnwork made everything to order in batches, with lead times that varied from two to nine weeks by item. No off-the-shelf platform could communicate that honestly, and the founder was spending fifteen hours a week answering 'when will it ship'.",
    approach: [
      "Built a made-to-order model with per-item lead times surfaced on the PDP, the cart and the confirmation",
      "Added a kiln-schedule page showing which batches are firing and when — now their most-visited page after the homepage",
      "Automated production-stage notifications, cutting 'where is my order' contacts by 84%",
      "Introduced a waitlist mechanic for sold-out batches that now pre-sells 60% of each run",
    ],
    results: [
      { value: "£2.1m", label: "Revenue in 18 months" },
      { value: "−84%", label: "'Where is my order' contacts" },
      { value: "60%", label: "Of each batch pre-sold via waitlist" },
      { value: "15 hrs", label: "Founder time returned per week" },
    ],
    quote: {
      text: "The kiln schedule page was their idea and I thought it was mad. It turns out customers would rather wait nine weeks if you tell them why.",
      author: "Nell Armitage",
      role: "Founder, Kilnwork Ceramics",
      initials: "NA",
    },
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

export const clientLogos = [
  "Northbank Coffee",
  "Atlas Outdoor",
  "Maison Lune",
  "Grid Supply Co.",
  "Verdant Home",
  "Kilnwork Ceramics",
  "Halcyon Audio",
  "Fenwick & Bell",
  "Rye Provisions",
  "Studio Mora",
  "Bright Harbour",
  "Trellis Botanics",
];

export type AgencyReview = {
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  rating: number;
  project: string;
  hue: number;
};

export const agencyReviews: AgencyReview[] = [
  {
    quote:
      "We have worked with four agencies in eight years. VapePuffs is the only one that pushed back on our brief before signing the contract, and the only one whose estimate matched the invoice at the end.",
    author: "Sarah Whitlock",
    role: "Founder",
    company: "Northbank Coffee",
    initials: "SW",
    rating: 5,
    project: "Storefront build + retention",
    hue: 28,
  },
  {
    quote:
      "The migration was the least dramatic weekend of my professional life, which after fourteen years of Magento is the highest praise I can offer anybody.",
    author: "Tom Beresford",
    role: "eCommerce Director",
    company: "Atlas Outdoor",
    initials: "TB",
    rating: 5,
    project: "Replatform, 9,400 SKUs",
    hue: 152,
  },
  {
    quote:
      "They run their own store, so when they said a pattern would not work they could show us the test where it had not worked for them. That changed the conversation entirely.",
    author: "Camille Roux",
    role: "Managing Director",
    company: "Maison Lune",
    initials: "CR",
    rating: 5,
    project: "Brand + storefront rebuild",
    hue: 320,
  },
  {
    quote:
      "Not everything landed. Two of the first four experiments lost, and they said so in the readout with the numbers attached rather than quietly moving on. That is why we renewed.",
    author: "Priti Shah",
    role: "Founder",
    company: "Verdant Home",
    initials: "PS",
    rating: 4,
    project: "Conversion programme",
    hue: 130,
  },
  {
    quote:
      "Our internal engineers were sceptical about an agency touching the pricing layer. They were on the pull requests within a fortnight and are still maintaining it two years later without us.",
    author: "Alan Deakin",
    role: "Operations Director",
    company: "Grid Supply Co.",
    initials: "AD",
    rating: 5,
    project: "B2B headless portal",
    hue: 210,
  },
  {
    quote:
      "I am a ceramicist. They explained a lead-time architecture to me in language I understood and never once made me feel stupid for asking.",
    author: "Nell Armitage",
    role: "Founder",
    company: "Kilnwork Ceramics",
    initials: "NA",
    rating: 5,
    project: "Made-to-order storefront",
    hue: 42,
  },
];

export const agencyProcess = [
  {
    phase: "01",
    title: "Diagnose",
    duration: "2 weeks",
    body: "Analytics audit, session review, customer interviews and a merchandising teardown. We finish with a written diagnosis of what is costing you money, and it is yours whether or not you hire us for the rest.",
    outputs: ["Written diagnosis", "Prioritised opportunity list", "Sized commercial case"],
  },
  {
    phase: "02",
    title: "Design",
    duration: "3 – 5 weeks",
    body: "Information architecture, then a design system built inside real product layouts. Nothing is signed off as a static frame — you approve it in a working prototype with your own catalogue in it.",
    outputs: ["IA and flows", "Design system in Figma", "Clickable prototype"],
  },
  {
    phase: "03",
    title: "Build",
    duration: "6 – 10 weeks",
    body: "Two-week sprints in your repository, with a demo environment updated on every merge. Your engineers are on the pull requests from sprint one — this is not a black box that opens at the end.",
    outputs: ["Storefront in your repo", "Test suite and CI", "Staging on every branch"],
  },
  {
    phase: "04",
    title: "Launch",
    duration: "1 – 3 weeks",
    body: "Staged cutover with a tested rollback at every stage, a monitored launch window and a war-room channel that stays open for a fortnight. We have never used a rollback and we test one every time anyway.",
    outputs: ["Cutover runbook", "Rollback plan", "30 days of monitoring"],
  },
  {
    phase: "05",
    title: "Compound",
    duration: "Ongoing",
    body: "A launch is a starting position, not a result. The retained programme runs experiments, reports on cohorts and keeps the thing getting better after everyone has stopped paying attention to it.",
    outputs: ["Monthly experiments", "Quarterly readout", "Cohort reporting"],
  },
];

export const agencyPackages = [
  {
    name: "Diagnostic",
    price: "£6,500",
    cadence: "one-off, two weeks",
    summary: "A written, evidenced diagnosis of what is costing you conversion — with no obligation to buy anything else.",
    features: [
      "Analytics and event model audit",
      "20 recorded session reviews",
      "Five customer interviews",
      "Merchandising and IA teardown",
      "Prioritised opportunity list with sizing",
      "90-minute readout with your team",
    ],
    highlight: false,
    cta: "Book a diagnostic",
  },
  {
    name: "Full Build",
    price: "From £48,000",
    cadence: "10 – 14 weeks",
    summary: "Design system, storefront, checkout and analytics — shipped, in your repository, with your team trained on it.",
    features: [
      "Everything in Diagnostic",
      "Complete design system",
      "Next.js storefront and checkout",
      "CMS setup and editor training",
      "Analytics and consent management",
      "Staged launch with rollback plan",
      "30 days of post-launch monitoring",
    ],
    highlight: true,
    cta: "Scope a build",
  },
  {
    name: "Retained Growth",
    price: "From £7,500",
    cadence: "per month, 6-month minimum",
    summary: "An ongoing experiment and lifecycle programme, with a quarterly readout that includes the losses.",
    features: [
      "2 – 4 shipped experiments a month",
      "Lifecycle and retention programme",
      "Cohort and repeat-rate reporting",
      "Monthly research sessions",
      "Quarterly leadership readout",
      "Priority engineering support",
    ],
    highlight: false,
    cta: "Talk about retainer",
  },
];

export const agencyFaqs = [
  {
    q: "Who actually does the work?",
    a: "The people you meet in the pitch. We are eleven, we run one to two projects at a time, and we do not have a delivery team you have not been introduced to. If we are too busy to staff you properly we will say so and give you a date.",
  },
  {
    q: "Do we own the code?",
    a: "Entirely, from the first commit, in your repository under your organisation. There is no proprietary framework, no licence, and nothing that stops you taking it in-house or to another agency tomorrow.",
  },
  {
    q: "What platforms do you work with?",
    a: "Shopify and Shopify Plus most often, plus Commerce Layer, Medusa, BigCommerce and bespoke APIs. The storefront is almost always Next.js. If you tell us your requirements point at a platform we do not work with, we will tell you that rather than bend the project towards us.",
  },
  {
    q: "Will you work with our existing team?",
    a: "Preferably. The best projects we run have client engineers on the pull requests from sprint one. We are equally happy being the whole team, but we will always push for knowledge transfer rather than dependency.",
  },
  {
    q: "How do you price?",
    a: "Fixed price against a fixed scope, in phases, with the scope written down in enough detail to be argued about. Changes go through a written change order with a price on it. We do not do time and materials because it makes us the only party who benefits from things taking longer.",
  },
  {
    q: "What if the project goes wrong?",
    a: "Phases are separately terminable with two weeks' notice, and you keep everything produced to that point. We have had two projects end early in six years — in both cases the client kept the work and we parted on good terms.",
  },
  {
    q: "Do you take equity or revenue share?",
    a: "Occasionally, for early-stage brands where it makes more sense than a cash fee, and only where we would have taken the project at full rate anyway. Ask us.",
  },
  {
    q: "How quickly can you start?",
    a: "Diagnostics usually within two to three weeks. Build engagements typically start six to ten weeks out. If you need something faster, say so — we occasionally have a gap.",
  },
];

export const agencyTeam = [
  {
    name: "Ines Karlsen",
    role: "Partner, Strategy",
    initials: "IK",
    bio: "Fifteen years in commerce operations, most recently running a £40m multi-market business. Leads diagnostics and does most of the arguing.",
    hue: 268,
  },
  {
    name: "Priya Raghavan",
    role: "Partner, Engineering",
    initials: "PR",
    bio: "Built and still owns the VapePuffs storefront. Specialises in migrations that do not lose traffic and checkouts that do not lose orders.",
    hue: 200,
  },
  {
    name: "Marcus Oyelaran",
    role: "Design Lead",
    initials: "MO",
    bio: "Design systems and product discovery. Has an unreasonable opinion about product grids and is usually right about it.",
    hue: 320,
  },
  {
    name: "Owen Bennett",
    role: "Growth Lead",
    initials: "OB",
    bio: "Lifecycle, retention and experimentation. Runs our testing programme and insists on reporting the losses.",
    hue: 152,
  },
];

export const engagementTypes = [
  "New storefront build",
  "Replatform or migration",
  "Conversion optimisation",
  "Brand and design system",
  "Headless architecture",
  "Retention and lifecycle",
  "Not sure yet",
];

export const budgetBands = [
  "Under £25,000",
  "£25,000 – £50,000",
  "£50,000 – £100,000",
  "£100,000+",
  "Monthly retainer",
];
