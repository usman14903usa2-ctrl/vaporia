export type Subcategory = {
  slug: string;
  name: string;
  blurb: string;
};

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  hue: number;
  icon: "device" | "disposable" | "bottle" | "coil" | "accessory" | "bundle";
  subcategories: Subcategory[];
};

export const categories: Category[] = [
  {
    slug: "devices",
    name: "Devices & Mods",
    tagline: "Hardware that lasts",
    hue: 268,
    icon: "device",
    description:
      "From pocket pod systems to 200W dual-battery mods, every device we stock is bench-tested for consistent wattage delivery, safe cell venting and real-world battery life. If it drifts more than 5% off its rated output, it does not make the shelf.",
    subcategories: [
      {
        slug: "pod-systems",
        name: "Pod Systems",
        blurb: "Refillable, pocketable and draw-activated — the easiest way to move on from disposables.",
      },
      {
        slug: "box-mods",
        name: "Box Mods",
        blurb: "High-wattage regulated mods with temperature control, custom curves and swappable cells.",
      },
      {
        slug: "vape-pens",
        name: "Vape Pens",
        blurb: "Slim cylindrical devices with all-day batteries and simple one-button operation.",
      },
      {
        slug: "starter-kits",
        name: "Starter Kits",
        blurb: "Everything in one box: device, coils, charging cable and a bottle to get you going.",
      },
    ],
  },
  {
    slug: "disposables",
    name: "Disposables",
    tagline: "Zero setup, full flavour",
    hue: 190,
    icon: "disposable",
    description:
      "Pre-filled, pre-charged and ready out of the pouch. We only list disposables with mesh coils and honest puff counts — every figure on this page has been verified on a puff machine at a 3-second draw.",
    subcategories: [
      {
        slug: "under-5000-puffs",
        name: "Under 5,000 Puffs",
        blurb: "Compact, lightweight and ideal as a backup or a weekend device.",
      },
      {
        slug: "5000-10000-puffs",
        name: "5,000 – 10,000 Puffs",
        blurb: "The sweet spot — rechargeable, mesh-coiled and good for one to two weeks of typical use.",
      },
      {
        slug: "10000-plus-puffs",
        name: "10,000+ Puffs",
        blurb: "Big-tank, screen-equipped disposables with adjustable airflow and dual mesh.",
      },
      {
        slug: "nicotine-free",
        name: "Nicotine Free",
        blurb: "0mg options for flavour chasers and anyone finishing their step-down plan.",
      },
    ],
  },
  {
    slug: "e-liquids",
    name: "E-Liquids",
    tagline: "Mixed in small batches",
    hue: 152,
    icon: "bottle",
    description:
      "Over four hundred juices, all steeped, batch-coded and lab-reported. Filter by nicotine type, VG/PG ratio or flavour family — and if a bottle does not taste the way we described it, send it back.",
    subcategories: [
      {
        slug: "freebase",
        name: "Freebase Nicotine",
        blurb: "Traditional nicotine for sub-ohm devices — bigger clouds, smoother at low strengths.",
      },
      {
        slug: "nicotine-salts",
        name: "Nicotine Salts",
        blurb: "Fast-absorbing salts for pods and MTL kits — satisfying at 10mg and 20mg.",
      },
      {
        slug: "shortfills",
        name: "Shortfills",
        blurb: "50ml and 100ml nicotine-free bottles with headroom for your own nic shots.",
      },
      {
        slug: "nic-shots",
        name: "Nic Shots",
        blurb: "10ml unflavoured boosters in 18mg and 20mg, freebase or salt.",
      },
    ],
  },
  {
    slug: "coils-and-pods",
    name: "Coils & Pods",
    tagline: "Keep it tasting new",
    hue: 32,
    icon: "coil",
    description:
      "Genuine replacement coils and pods, verified against the manufacturer's authentication codes. Counterfeit mesh burns dry and tastes it — we buy direct so you never find out what that is like.",
    subcategories: [
      {
        slug: "replacement-coils",
        name: "Replacement Coils",
        blurb: "Mesh and round-wire heads from 0.15Ω to 1.2Ω for every tank we sell.",
      },
      {
        slug: "replacement-pods",
        name: "Replacement Pods",
        blurb: "Empty and pre-filled cartridges for the most popular pod systems.",
      },
      {
        slug: "rba-rda",
        name: "RBA & RDA",
        blurb: "Rebuildable decks, build kits and pre-made coils for people who like a screwdriver.",
      },
    ],
  },
  {
    slug: "accessories",
    name: "Accessories",
    tagline: "The supporting cast",
    hue: 210,
    icon: "accessory",
    description:
      "Batteries, chargers, cotton, glass, drip tips and the cases that stop all of it rattling around a bag. Unglamorous, but this is the category that decides whether your setup works on a Tuesday morning.",
    subcategories: [
      {
        slug: "batteries-chargers",
        name: "Batteries & Chargers",
        blurb: "Authentic 18650 and 21700 cells plus smart multi-bay chargers with cell diagnostics.",
      },
      {
        slug: "tanks",
        name: "Tanks & Atomisers",
        blurb: "Sub-ohm and MTL tanks with bubble glass, top-fill and adjustable bottom airflow.",
      },
      {
        slug: "cases-lanyards",
        name: "Cases & Lanyards",
        blurb: "Hard shells, silicone sleeves and lanyards so your device survives your pocket.",
      },
      {
        slug: "cotton-wire",
        name: "Cotton & Wire",
        blurb: "Organic cotton, fused clapton spools and build tools for rebuildable decks.",
      },
    ],
  },
  {
    slug: "bundles-deals",
    name: "Bundles & Deals",
    tagline: "Buy the set, keep the change",
    hue: 340,
    icon: "bundle",
    description:
      "Curated multipacks and hardware bundles priced below the sum of their parts. Stock rotates weekly and clearance lines are final sale — when a bundle sells out it does not come back.",
    subcategories: [
      {
        slug: "starter-bundles",
        name: "Starter Bundles",
        blurb: "A device, a month of coils and two liquids, matched by our team and discounted as a set.",
      },
      {
        slug: "liquid-multipacks",
        name: "Liquid Multipacks",
        blurb: "Four, six or ten-bottle packs across a flavour family at tiered pricing.",
      },
      {
        slug: "clearance",
        name: "Clearance",
        blurb: "End-of-line hardware and short-dated liquid at up to 60% off. Final sale.",
      },
    ],
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export const getSubcategory = (categorySlug: string, subSlug: string) => {
  const cat = getCategory(categorySlug);
  if (!cat) return undefined;
  const sub = cat.subcategories.find((s) => s.slug === subSlug);
  return sub ? { category: cat, subcategory: sub } : undefined;
};

export const allSubcategoryPaths = categories.flatMap((c) =>
  c.subcategories.map((s) => ({ category: c.slug, subcategory: s.slug })),
);
