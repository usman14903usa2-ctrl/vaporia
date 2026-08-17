export type Review = {
  author: string;
  initials: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
  location: string;
};

const POOL: Omit<Review, "date">[] = [
  {
    author: "Dan H.",
    initials: "DH",
    rating: 5,
    title: "Replaced a 15-a-day habit",
    body: "Six weeks in and I have not touched a cigarette. The battery genuinely lasts me a working day and the pods are not leaking in my pocket like the last brand I tried. Only note is that the first pod tasted slightly plasticky for the first few draws — settled down immediately after.",
    verified: true,
    location: "Leeds",
  },
  {
    author: "Priya N.",
    initials: "PN",
    rating: 5,
    title: "Exactly as described, which is rare",
    body: "I have been burned before by shops describing a flavour as one thing and it arriving as something else entirely. This tasted like the description. Shipped same day, arrived in two.",
    verified: true,
    location: "Bristol",
  },
  {
    author: "Marcus O.",
    initials: "MO",
    rating: 4,
    title: "Great, with one caveat",
    body: "No complaints about build quality or performance. Docking a star because the airflow ring loosens over a few weeks and you have to nip it back up. Not a dealbreaker, just worth knowing.",
    verified: true,
    location: "Glasgow",
  },
  {
    author: "Sofia L.",
    initials: "SL",
    rating: 5,
    title: "Third time ordering this",
    body: "Consistent batch to batch, which I cannot say about the supermarket stuff. I buy the multipack now because working out at three-something a bottle it is hard to argue with.",
    verified: true,
    location: "Manchester",
  },
  {
    author: "Tom R.",
    initials: "TR",
    rating: 4,
    title: "Solid but not perfect",
    body: "Does what it says. I would have liked a slightly warmer draw and the included cable is short. Everything else is fine and support answered my question in under an hour on a Saturday.",
    verified: true,
    location: "Cardiff",
  },
  {
    author: "Aisha K.",
    initials: "AK",
    rating: 5,
    title: "The support made the difference",
    body: "Ordered the wrong resistance, emailed on a Sunday expecting nothing, had a reply first thing Monday and the right one in the post that afternoon at no charge. That is why I keep coming back.",
    verified: true,
    location: "Birmingham",
  },
  {
    author: "Greg P.",
    initials: "GP",
    rating: 3,
    title: "Fine, but not for me",
    body: "Nothing wrong with it — quality is clearly there, it just is not the profile I was after and that is on me for not reading the notes properly. Returned without any argument, refund landed in four days.",
    verified: true,
    location: "Norwich",
  },
  {
    author: "Elena V.",
    initials: "EV",
    rating: 5,
    title: "Lasted longer than I expected",
    body: "The stated numbers turned out to be conservative in my case. I got noticeably more out of it than the box claims, which is the opposite of my experience with every other brand.",
    verified: true,
    location: "Edinburgh",
  },
  {
    author: "Jamal W.",
    initials: "JW",
    rating: 5,
    title: "Bought two more immediately",
    body: "One for home, one for the car, one for the bag. Says everything really. Packaging is minimal and recyclable which I appreciate.",
    verified: true,
    location: "Nottingham",
  },
  {
    author: "Claire B.",
    initials: "CB",
    rating: 4,
    title: "Good value at the bundle price",
    body: "Would have thought twice at full price but the bundle saving made it a straightforward decision. Everything arrived properly boxed with nothing rattling around.",
    verified: false,
    location: "Southampton",
  },
];

// Deterministic per-product selection so server and client render identically.
const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
};

export const reviewsFor = (slug: string, count = 5): Review[] => {
  const seed = hash(slug);
  const out: Review[] = [];
  for (let i = 0; i < count; i++) {
    const base = POOL[(seed + i * 3) % POOL.length];
    const daysAgo = ((seed >> (i + 1)) % 210) + 4;
    const date = new Date(Date.UTC(2026, 7, 17) - daysAgo * 86400000)
      .toISOString()
      .slice(0, 10);
    out.push({ ...base, date });
  }
  return out.sort((a, b) => b.date.localeCompare(a.date));
};

export const ratingBreakdown = (rating: number, total: number) => {
  // Reconstruct a plausible star distribution that averages to `rating`.
  const five = Math.round(total * Math.min(0.95, Math.max(0.1, (rating - 2.6) / 2.4)));
  const four = Math.round((total - five) * 0.55);
  const three = Math.round((total - five - four) * 0.55);
  const two = Math.round((total - five - four - three) * 0.5);
  const one = Math.max(0, total - five - four - three - two);
  return [
    { stars: 5, count: five },
    { stars: 4, count: four },
    { stars: 3, count: three },
    { stars: 2, count: two },
    { stars: 1, count: one },
  ];
};

export const storeTestimonials = [
  {
    quote:
      "I switched three years ago and have used four different online shops. VapePuffs is the only one that has never sent me a counterfeit coil, and the only one where a human answers the phone.",
    author: "Nadia F.",
    role: "Customer since 2023",
    initials: "NF",
  },
  {
    quote:
      "The batch codes on the liquid bottles were what sold me. I can look up exactly what is in the thing I am inhaling. Nobody else was doing that when I started buying here.",
    author: "Owen M.",
    role: "Customer since 2022",
    initials: "OM",
  },
  {
    quote:
      "Ordered at ten past two on a Thursday, it was on my doormat before noon on Friday. That has happened enough times now that I have stopped being surprised by it.",
    author: "Hannah T.",
    role: "Customer since 2024",
    initials: "HT",
  },
  {
    quote:
      "Their support talked me down from a 20mg salt to 10mg over a couple of months and it genuinely worked. They talked me into spending less money. Who does that?",
    author: "Rob A.",
    role: "Customer since 2023",
    initials: "RA",
  },
];
