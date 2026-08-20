export const agency = {
  name: "VapePuffs Commerce Studio",
  short: "Commerce Studio",
  promise: "We design and build eCommerce stores.",
  intro:
    "We run our own store — the one you were just browsing. It is built and maintained in-house, and we offer that same capability to other brands: storefront builds, replatforming, conversion work and retention programmes.",
  email: "vapesquadebay@gmail.com",
  phone: "07448 433049",
  addressLine: "Subunit 5, 10-16 Harris St, Manchester M8 8EG",
};

export const howWeWork = [
  {
    title: "You own everything",
    body: "Your repository, under your organisation, from the first commit. No proprietary framework, no licence, nothing that stops you taking the work in-house or elsewhere.",
  },
  {
    title: "Fixed price, fixed scope",
    body: "Written in enough detail to be argued about before anyone signs. Changes go through a written change order with a price on it.",
  },
  {
    title: "The people you meet do the work",
    body: "You are introduced to whoever will actually be building it. If we cannot staff your project properly we will say so and give you a date.",
  },
  {
    title: "Your engineers on the pull requests",
    body: "From the first sprint, if you have a technical team. We would rather transfer knowledge than manufacture a dependency.",
  },
  {
    title: "Phases are separately terminable",
    body: "Two weeks' notice, and you keep everything produced up to that point.",
  },
  {
    title: "We report what did not work",
    body: "Most experiments fail. Readouts include the ones that lost, with the numbers attached, because that is what makes them useful.",
  },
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
      "The technical half of a migration is the easy half. The hard half is moving thousands of URLs, a review corpus and years of accumulated search equity without a traffic cliff. That is the part we plan around first.",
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
      "Most CRO engagements are a list of best practices applied without measurement. Ours is a running experiment programme: a prioritised hypothesis backlog, properly powered tests, and a quarterly readout that includes the tests that lost. We will tell you when an idea did not work.",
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
      "When you are running six locales, three price books and a B2B portal off the same catalogue, a monolith starts costing more than it saves. We design and build composable architectures — and, just as often, we talk clients out of needing one, because plenty of stores are better off where they are.",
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

export const agencyProcess = [
  {
    phase: "01",
    title: "Diagnose",
    duration: "2 weeks",
    body: "Analytics audit, session review, customer interviews and a merchandising teardown. We finish with a written diagnosis of what we think is costing you money, and it is yours whether or not you hire us for the rest.",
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
    body: "Staged cutover with a tested rollback at every stage, a monitored launch window and a war-room channel that stays open for a fortnight. We test a rollback every time regardless of how confident we are.",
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
    summary: "A written, evidenced view of what is costing you conversion — with no obligation to buy anything else.",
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
    summary: "An ongoing experiment and lifecycle programme, with a quarterly readout that includes what did not work.",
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
    q: "Who does the work?",
    a: "The people you meet in the pitch. We run a small number of projects at a time and there is no delivery team you have not been introduced to. If we are too busy to staff you properly we will say so and give you a date.",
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
    a: "Phases are separately terminable with two weeks’ notice, and you keep everything produced up to that point. Nothing is locked to us.",
  },
  {
    q: "Do you take equity or revenue share?",
    a: "Occasionally, for early-stage brands where it makes more sense than a cash fee. Ask us.",
  },
  {
    q: "How quickly can you start?",
    a: "Ask us — availability changes. If you need something faster than we can commit to, we will tell you rather than string it out.",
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
