export type Job = {
  slug: string;
  title: string;
  department: string;
  location: string;
  workplace: string;
  type: string;
  salary: string;
  postedAt: string;
  closesAt: string;
  summary: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
};

export const jobs: Job[] = [
  {
    slug: "full-stack-it-consultant",
    title: "Full Stack IT Consultant",
    department: "Technology",
    location: "Manchester",
    workplace: "Hybrid — Manchester",
    type: "Full-time",
    salary: "£35,000 – £45,000",
    postedAt: "2026-08-01",
    closesAt: "2026-08-30",
    summary:
      "Own the technology side of VapePuffs end to end — the storefront, the systems behind it, and the day-to-day IT the rest of the business runs on.",
    about:
      "We are a small independent vape retailer in Manchester, and this is the role that keeps the technical side of the business working. It is genuinely full stack in the broadest sense: some weeks you will be building features on the storefront, other weeks you will be integrating a courier API, fixing the stock sync, or sorting out the till system in the shop. You would be the person the whole business comes to, which means variety, real ownership, and no layers of process between deciding something and shipping it.",
    responsibilities: [
      "Build and maintain the Next.js storefront — product pages, checkout and the age-verification flow",
      "Look after the integrations that keep orders moving: payments, couriers, stock and the accounting sync",
      "Handle day-to-day IT for the office, the fulfilment unit and the retail shop",
      "Keep the site fast, secure and backed up, and be the first responder when something breaks",
      "Work directly with operations and customer service to automate the manual jobs that eat their week",
    ],
    requirements: [
      "Solid commercial experience across front end and back end — our stack is TypeScript, React, Next.js and PostgreSQL",
      "Comfortable owning a production system on your own, including the unglamorous parts",
      "Able to explain a technical trade-off to someone who is not technical, without condescension",
      "Practical problem solver — a lot of this job is working out what is actually wrong",
      "Right to work in the UK, and 18 or over",
    ],
    niceToHave: [
      "Ecommerce experience, particularly around checkout or payments",
      "Any exposure to age-restricted or otherwise regulated retail",
      "General IT and networking know-how for the shop and warehouse side",
    ],
  },
];

export const getJob = (slug: string) => jobs.find((j) => j.slug === slug);
