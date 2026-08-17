export type Job = {
  slug: string;
  title: string;
  department: "Engineering" | "Operations" | "Customer Experience" | "Marketing" | "Compliance" | "Retail" | "Design";
  location: string;
  workplace: "Remote (UK)" | "Hybrid — Manchester" | "On-site — Manchester";
  type: "Full-time" | "Part-time" | "Contract" | "Placement";
  salary: string;
  postedAt: string;
  closesAt: string;
  featured: boolean;
  summary: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  hiringManager: { name: string; role: string; initials: string };
  process: { step: string; detail: string }[];
};

export const departments = [
  "Engineering",
  "Operations",
  "Customer Experience",
  "Marketing",
  "Compliance",
  "Retail",
  "Design",
] as const;

export const jobs: Job[] = [
  {
    slug: "senior-frontend-engineer",
    title: "Senior Frontend Engineer",
    department: "Engineering",
    location: "Manchester or anywhere in the UK",
    workplace: "Remote (UK)",
    type: "Full-time",
    salary: "£72,000 – £88,000 + equity",
    postedAt: "2026-07-28",
    closesAt: "2026-09-05",
    featured: true,
    summary:
      "Own the storefront experience end to end — product discovery, checkout and the age-verification flow that sits in front of both.",
    about:
      "Our storefront does about £14m a year through a Next.js application that our team of six owns entirely, from the design tokens to the edge cache configuration. We are looking for someone senior enough to argue with us about it. The immediate work is a rebuild of the faceted search and filtering experience, which is currently the slowest and least loved part of the site, followed by a checkout that has not been meaningfully revisited in two years.",
    responsibilities: [
      "Lead the rebuild of product discovery: faceted search, filtering, and the category and subcategory landing experiences",
      "Own Core Web Vitals for the storefront and hold the line on a sub-1.8s LCP at the 75th percentile",
      "Work directly with our compliance lead on the age-verification flow, where a UX improvement and a legal requirement often disagree",
      "Extend and maintain the component library that both the storefront and our internal tools consume",
      "Review pull requests thoughtfully and mentor two mid-level engineers",
    ],
    requirements: [
      "Five or more years building production frontends, at least two of them in React",
      "Deep familiarity with a modern React meta-framework and its rendering trade-offs — we use Next.js App Router",
      "A track record of shipping performance work that moved a real metric, not just a Lighthouse score",
      "Comfort with TypeScript in a codebase where the types are load-bearing",
      "Genuine care about accessibility — we hold ourselves to WCAG 2.2 AA and get audited annually",
    ],
    niceToHave: [
      "Experience in ecommerce, particularly around checkout or payments",
      "Familiarity with age-restricted or otherwise regulated retail",
      "Design sensibility strong enough that you notice when something is 2px off",
    ],
    hiringManager: { name: "Priya Raghavan", role: "Head of Engineering", initials: "PR" },
    process: [
      { step: "Intro call — 30 min", detail: "With Priya. Mutual scoping, no whiteboard, no trivia." },
      { step: "Technical conversation — 75 min", detail: "We walk through a real PR from our repo and you tell us what you would change." },
      { step: "Paid work sample — 4 hrs", detail: "Paid at £500. A scoped, realistic task done in your own time, or an equivalent pairing session if you prefer." },
      { step: "Team & founder chat — 45 min", detail: "Meet two of the engineers you would work with, plus a founder." },
      { step: "Offer", detail: "We aim to decide within 48 hours of the last stage." },
    ],
  },
  {
    slug: "backend-engineer-payments",
    title: "Backend Engineer, Payments & Fulfilment",
    department: "Engineering",
    location: "Manchester",
    workplace: "Hybrid — Manchester",
    type: "Full-time",
    salary: "£65,000 – £80,000 + equity",
    postedAt: "2026-08-04",
    closesAt: "2026-09-19",
    featured: true,
    summary:
      "Keep money and parcels moving. Payments, order orchestration, courier integrations and the reconciliation that catches it when they disagree.",
    about:
      "Card processing for age-restricted goods is a genuinely awkward corner of fintech — acquirers are cautious, chargeback thresholds are tight, and half the payment providers you would reach for first will not touch us. You would own that relationship in code: the payment service, the order state machine behind it, and the integrations with three couriers whose APIs were all designed in different decades.",
    responsibilities: [
      "Own the payment service: authorisation, capture, refunds, and the reconciliation job that catches drift between our ledger and the acquirer's",
      "Maintain and extend the order state machine that coordinates picking, age checks, dispatch and returns",
      "Build and monitor courier integrations, including the tracking webhooks that feed customer notifications",
      "Improve our chargeback response tooling — we currently fight them semi-manually and win less often than we should",
      "Participate in a light on-call rotation (one week in five, rarely paged)",
    ],
    requirements: [
      "Four or more years of backend work in a typed language — our stack is TypeScript on Node with PostgreSQL",
      "Hands-on experience with a payment provider integration beyond the happy path",
      "Comfort designing around idempotency, retries and eventual consistency, and able to explain why they matter to a non-engineer",
      "Sound instincts about what to log, what to alert on, and what to ignore",
    ],
    niceToHave: [
      "Exposure to PCI DSS scope reduction",
      "Experience with warehouse or fulfilment systems",
      "Any familiarity with UK excise or customs processes",
    ],
    hiringManager: { name: "Priya Raghavan", role: "Head of Engineering", initials: "PR" },
    process: [
      { step: "Intro call — 30 min", detail: "With Priya." },
      { step: "System design — 60 min", detail: "We design a refund flow together on a shared document." },
      { step: "Paid work sample — 4 hrs", detail: "Paid at £500, scoped to a realistic reconciliation problem." },
      { step: "Team chat — 45 min", detail: "With two engineers and our Head of Operations." },
      { step: "Offer", detail: "Within 48 hours of the final stage." },
    ],
  },
  {
    slug: "product-designer",
    title: "Product Designer",
    department: "Design",
    location: "Manchester",
    workplace: "Hybrid — Manchester",
    type: "Full-time",
    salary: "£58,000 – £70,000",
    postedAt: "2026-08-11",
    closesAt: "2026-09-26",
    featured: false,
    summary:
      "The second designer on a team of thirty-eight. Own the storefront's design system and the flows that make or break a first-time switcher.",
    about:
      "Most of our customers arrive mid-decision: they have decided to stop smoking and have not decided anything else. The design problem is helping someone make five technical choices — device, strength, nicotine type, flavour, coil — without needing to become an expert first. That is a harder and more interesting problem than it looks, and it is largely unsolved on our site today.",
    responsibilities: [
      "Own and evolve the storefront design system in Figma, in genuine partnership with engineering rather than over a wall",
      "Design the guided product-finder flow from research through to shipped interface",
      "Run moderated sessions with real customers — we will get you five a month, minimum",
      "Design for the compliance constraints rather than around them: age gates, mandatory warnings, strength caps",
      "Contribute to brand work: packaging inserts, campaign pages, the occasional print piece",
    ],
    requirements: [
      "A portfolio with at least two shipped ecommerce or transactional flows, with the reasoning shown",
      "Fluency in Figma including components, variables and auto-layout at a systems level",
      "Evidence you have run your own research rather than waiting for someone to hand you findings",
      "Comfort designing within hard constraints you cannot negotiate away",
    ],
    niceToHave: [
      "Motion design or prototyping skills",
      "Some front-end literacy — enough to read a component and know what is expensive",
      "Experience in regulated or age-restricted retail",
    ],
    hiringManager: { name: "Marcus Oyelaran", role: "Design Lead", initials: "MO" },
    process: [
      { step: "Intro call — 30 min", detail: "With Marcus." },
      { step: "Portfolio walkthrough — 60 min", detail: "Two projects, in depth, with the parts that went wrong included." },
      { step: "Design exercise — 4 hrs", detail: "Paid at £500. Take-home, discussed live afterwards." },
      { step: "Team chat — 45 min", detail: "With engineering and customer experience." },
      { step: "Offer", detail: "Within 48 hours." },
    ],
  },
  {
    slug: "customer-experience-advisor",
    title: "Customer Experience Advisor",
    department: "Customer Experience",
    location: "Manchester",
    workplace: "On-site — Manchester",
    type: "Full-time",
    salary: "£28,000 – £33,000 + quarterly bonus",
    postedAt: "2026-08-13",
    closesAt: "2026-09-12",
    featured: true,
    summary:
      "Answer the phone, the chat and the email — and talk people through the first fortnight of switching, which is where most attempts fail.",
    about:
      "This is not a script-reading job. Our advisors spend a good part of the day talking someone out of a device that is wrong for them, explaining why their coil burned out in three days, or walking a nervous first-timer through priming. We measure resolution and customer sentiment, not handle time, and nobody here has a call quota.",
    responsibilities: [
      "Handle inbound chat, email and phone conversations across the working day",
      "Diagnose hardware faults from a customer description and decide between advice, replacement or warranty claim",
      "Guide switchers through strength selection and the first two weeks, following up proactively where it will help",
      "Log recurring product problems so buying and engineering hear about them within days rather than quarters",
      "Cover the Saturday shift roughly one weekend in four, with a weekday off in exchange",
    ],
    requirements: [
      "Experience in a customer-facing role where you had to solve rather than deflect",
      "Clear, warm written English — a good chunk of this job is typing",
      "Willingness to become genuinely knowledgeable about the products, which takes about six weeks",
      "18 or over, for the obvious legal reason",
    ],
    niceToHave: [
      "Personal experience of switching from smoking",
      "Retail or technical support background",
      "A second language, particularly Polish, Urdu or Romanian",
    ],
    hiringManager: { name: "Hannah Doyle", role: "Head of Customer Experience", initials: "HD" },
    process: [
      { step: "Phone screen — 20 min", detail: "A quick conversation with the CX team." },
      { step: "Scenario exercise — 45 min", detail: "Three realistic customer situations, discussed in person." },
      { step: "Half-day trial — paid", detail: "Paid at day rate. Sit with the team, listen in, try a few chats." },
      { step: "Offer", detail: "Usually same week." },
    ],
  },
  {
    slug: "warehouse-operative",
    title: "Warehouse Operative (Picking & Dispatch)",
    department: "Operations",
    location: "Harris Street, Manchester",
    workplace: "On-site — Manchester",
    type: "Full-time",
    salary: "£26,500 + overtime at 1.5×",
    postedAt: "2026-08-06",
    closesAt: "2026-09-01",
    featured: false,
    summary:
      "Pick, pack and dispatch around 900 orders a day to a 15:00 cut-off, with age-verified labelling on every one.",
    about:
      "The 15:00 same-day dispatch promise on the front of our website is kept or broken in this room. It is a physical job with a hard daily deadline and a genuinely good team — average tenure in the unit is a little over three years, which is unusual for warehouse work.",
    responsibilities: [
      "Pick and pack orders accurately against a handheld scanner",
      "Apply age-verified courier labelling correctly on every nicotine-containing parcel",
      "Carry out goods-in checks, including batch code verification on liquid deliveries",
      "Maintain stock accuracy through rolling cycle counts",
      "Keep the battery storage area to spec — this one is not negotiable",
    ],
    requirements: [
      "Able to stand for a full shift and lift up to 20kg",
      "Accurate and methodical — our pick accuracy target is 99.7%",
      "Reliable timekeeping, because the cut-off does not move",
      "18 or over",
    ],
    niceToHave: [
      "Previous warehouse or fulfilment experience",
      "Forklift or counterbalance licence",
      "Any experience handling hazardous or regulated goods",
    ],
    hiringManager: { name: "Dev Sharma", role: "Operations Manager", initials: "DS" },
    process: [
      { step: "Phone screen — 15 min", detail: "Availability, right to work, a couple of practical questions." },
      { step: "Site visit & trial shift", detail: "Paid. Come and see the unit, do half a shift with the team." },
      { step: "Offer", detail: "Usually within two days of the trial." },
    ],
  },
  {
    slug: "compliance-manager",
    title: "Compliance Manager (Nicotine & Consumer Law)",
    department: "Compliance",
    location: "Manchester",
    workplace: "Hybrid — Manchester",
    type: "Full-time",
    salary: "£62,000 – £75,000",
    postedAt: "2026-07-19",
    closesAt: "2026-08-31",
    featured: false,
    summary:
      "Own TRPR notifications, age-verification policy, ingredient reporting and the relationship with our regulators.",
    about:
      "Nicotine retail is one of the more heavily regulated corners of British commerce, and the rules are actively moving — the disposables landscape has changed twice in eighteen months. This role decides what we can sell, how we describe it, and how we prove all of that to the MHRA and to Trading Standards.",
    responsibilities: [
      "Manage TRPR product notifications and keep the submission pipeline current across roughly 400 SKUs",
      "Own age-verification policy, our provider relationship and the quarterly audit of check outcomes",
      "Review all product copy, packaging and marketing against advertising restrictions before it ships",
      "Be the named point of contact for MHRA and Trading Standards correspondence",
      "Track and brief the business on regulatory change, with enough lead time to act on it",
    ],
    requirements: [
      "Three or more years in regulatory compliance, ideally in a consumer sector with product notification duties",
      "Working knowledge of the Tobacco and Related Products Regulations, or a strong analogue elsewhere",
      "Able to write a policy that a warehouse operative and a lawyer can both follow",
      "Comfortable saying no to commercial colleagues and explaining why",
    ],
    niceToHave: [
      "Experience with CLP labelling or REACH",
      "Prior dealings with the MHRA",
      "A legal or life sciences background",
    ],
    hiringManager: { name: "Ines Karlsen", role: "Chief Operating Officer", initials: "IK" },
    process: [
      { step: "Intro call — 30 min", detail: "With Ines." },
      { step: "Technical interview — 60 min", detail: "A regulatory scenario and a policy critique." },
      { step: "Panel — 60 min", detail: "With buying, marketing and operations." },
      { step: "Offer", detail: "Within a week." },
    ],
  },
  {
    slug: "lifecycle-marketing-manager",
    title: "Lifecycle Marketing Manager",
    department: "Marketing",
    location: "Anywhere in the UK",
    workplace: "Remote (UK)",
    type: "Full-time",
    salary: "£50,000 – £62,000",
    postedAt: "2026-08-09",
    closesAt: "2026-09-15",
    featured: false,
    summary:
      "Own email, SMS and the retention programme — inside advertising rules that rule out most of the usual playbook.",
    about:
      "We cannot advertise nicotine products on paid social or search in the UK. That removes about eighty per cent of the standard ecommerce growth toolkit and makes owned channels the entire game. Our email programme currently drives 31% of repeat revenue and it is under-built — the replenishment logic in particular is a blunt instrument that should be a sharp one.",
    responsibilities: [
      "Own the lifecycle programme end to end: welcome, replenishment, winback, subscription and post-purchase education",
      "Build replenishment timing off actual consumption data rather than a flat 30-day guess",
      "Run a genuine testing calendar with results you can defend statistically",
      "Work with compliance on every send, because the rules here are strict and the fines are real",
      "Report on cohort retention and repeat rate to the leadership team monthly",
    ],
    requirements: [
      "Four or more years in lifecycle, CRM or retention marketing for a consumer brand",
      "Hands-on with a modern ESP — we run Klaviyo — including segmentation and flow logic",
      "Comfortable with SQL to the level of pulling your own cohort data",
      "Experience marketing inside meaningful regulatory constraints",
    ],
    niceToHave: [
      "Subscription or replenishment-model experience",
      "SMS programme ownership",
      "A background in health or harm-reduction communications",
    ],
    hiringManager: { name: "Owen Bennett", role: "Marketing Director", initials: "OB" },
    process: [
      { step: "Intro call — 30 min", detail: "With Owen." },
      { step: "Portfolio & metrics review — 60 min", detail: "Walk us through a programme you built and what it did." },
      { step: "Planning exercise — 3 hrs", detail: "Paid at £400. Sketch a 90-day retention plan for us." },
      { step: "Team chat — 45 min", detail: "With compliance and analytics." },
      { step: "Offer", detail: "Within 48 hours." },
    ],
  },
  {
    slug: "retail-assistant-manager",
    title: "Assistant Store Manager",
    department: "Retail",
    location: "Manchester Northern Quarter",
    workplace: "On-site — Manchester",
    type: "Full-time",
    salary: "£31,000 – £35,000 + store bonus",
    postedAt: "2026-08-15",
    closesAt: "2026-09-22",
    featured: true,
    summary:
      "Second in command at our Manchester shop — a room where most conversations start with someone trying to quit smoking.",
    about:
      "Our Northern Quarter store does about 340 conversations a week and roughly a third of those are first-time switchers. The job is half retail management and half genuinely useful advice-giving. You would run the floor alongside the store manager, own the rota and stock, and step up when they are away.",
    responsibilities: [
      "Run the shop floor day to day and deputise for the store manager",
      "Own rota, stock counts and local ordering",
      "Carry out and record Challenge 25 age checks correctly, every time, without exception",
      "Coach two part-time assistants on product knowledge and switching advice",
      "Handle the store's Google and Trustpilot responses",
    ],
    requirements: [
      "Two or more years in retail with some supervisory responsibility",
      "Confidence with age-restricted sales and the paperwork that comes with them",
      "Strong product-learning ability — you will be the most knowledgeable person in the room within two months",
      "Weekend availability on a rota basis",
    ],
    niceToHave: [
      "Vape or tobacco retail experience",
      "Personal switching experience",
      "Visual merchandising skills",
    ],
    hiringManager: { name: "Dev Sharma", role: "Operations Manager", initials: "DS" },
    process: [
      { step: "Phone screen — 20 min", detail: "Fifteen minutes on availability and experience." },
      { step: "In-store interview — 60 min", detail: "At the Northern Quarter shop, with the store manager." },
      { step: "Paid trial shift", detail: "Half a day on the floor, paid at the role's day rate." },
      { step: "Offer", detail: "Usually the same week." },
    ],
  },
  {
    slug: "data-analyst-placement",
    title: "Data Analyst (12-Month Placement)",
    department: "Operations",
    location: "Manchester",
    workplace: "Hybrid — Manchester",
    type: "Placement",
    salary: "£24,000 pro rata",
    postedAt: "2026-08-01",
    closesAt: "2026-09-30",
    featured: false,
    summary:
      "A real placement year with real ownership — demand forecasting, coil replenishment models and the weekly trading pack.",
    about:
      "We take one placement student a year and we do not use them as a spreadsheet monkey. Last year's built the model that now drives our coil reorder points and cut stockouts by a third. You would sit with operations, report to our COO, and present to the leadership team monthly from month two.",
    responsibilities: [
      "Build and maintain the weekly trading pack",
      "Improve demand forecasting for fast-moving consumables — coils, pods and liquid",
      "Analyse return and warranty data to find product quality patterns early",
      "Support the buying team with supplier performance reporting",
    ],
    requirements: [
      "On track for a 2:1 or above in a numerate degree, on a course with a placement year",
      "Working SQL, and either Python or R",
      "Able to explain a finding to someone who does not want to see the workings",
      "18 or over",
    ],
    niceToHave: [
      "Any exposure to forecasting or inventory modelling",
      "Familiarity with a BI tool — we use Metabase",
    ],
    hiringManager: { name: "Ines Karlsen", role: "Chief Operating Officer", initials: "IK" },
    process: [
      { step: "Application review", detail: "CV and a short written answer, no cover letter required." },
      { step: "Technical task — 2 hrs", detail: "A small, realistic dataset and three questions." },
      { step: "Interview — 45 min", detail: "With Ines and the operations team." },
      { step: "Offer", detail: "Rolling — we close as soon as we find the right person." },
    ],
  },
];

export const getJob = (slug: string) => jobs.find((j) => j.slug === slug);

export const benefits = [
  {
    title: "Four-day week, full pay",
    body: "Thirty-two hours across four days for every salaried role. We trialled it for six months in 2024 and never went back.",
  },
  {
    title: "Genuinely flexible hours",
    body: "Core hours are 11:00 to 15:00. Outside those, arrange your day around your life rather than the other way round.",
  },
  {
    title: "£1,500 learning budget",
    body: "Per person, per year, no approval process under £500. Conferences, courses, books, whatever moves you forward.",
  },
  {
    title: "Private healthcare + dental",
    body: "From day one, including optical and mental health cover with no waiting period and no excess.",
  },
  {
    title: "Equity for everyone",
    body: "Every permanent employee, warehouse to leadership, gets options. Same scheme, same terms, no exceptions.",
  },
  {
    title: "Enhanced parental leave",
    body: "Six months at full pay for the primary carer, twelve weeks for the secondary, from your first day.",
  },
  {
    title: "Cycle to work & travel card loan",
    body: "Interest-free, up to the full annual cost, repaid over twelve months.",
  },
  {
    title: "Real pension contribution",
    body: "8% employer contribution, not the 3% statutory minimum, with no matching requirement from you.",
  },
];

export const cultureValues = [
  {
    title: "Say the actual number",
    body: "If a disposable does 6,200 puffs, we do not print 8,000 on the box. This applies internally too — no rounded-up roadmaps, no optimistic dates.",
  },
  {
    title: "The customer is often mid-quit",
    body: "A large share of the people we serve are trying to stop smoking. That raises the stakes on getting the advice right and rules out a few easy revenue tricks.",
  },
  {
    title: "Small team, real ownership",
    body: "Thirty-eight people. Nobody's job is to shepherd someone else's work through a process. If you own it, you decide it.",
  },
  {
    title: "Disagree in the room",
    body: "We would rather have the argument before we ship than the post-mortem after. Bring the objection while it can still change something.",
  },
];
