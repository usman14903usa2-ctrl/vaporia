export const site = {
  name: "VapePuffs",
  legalName: "VapePuffs Retail Ltd.",
  tagline: "Vape gear, chosen properly.",
  description:
    "Devices, disposables, e-liquids and coils — bench-tested, batch-coded and shipped the same day. VapePuffs is an independent vape retailer for people who care what they are inhaling.",
  email: "vapesquadebay@gmail.com",
  supportEmail: "vapesquadebay@gmail.com",
  phone: "07448 433049",
  address: {
    line1: "Subunit 5, 10-16 Harris St",
    line2: "Cheetham Hill",
    city: "Manchester",
    postcode: "M8 8EG",
    country: "United Kingdom",
  },
  hours: [
    { day: "Monday – Friday", time: "09:00 – 18:00" },
    { day: "Saturday", time: "10:00 – 16:00" },
    { day: "Sunday", time: "Closed (orders still ship Monday)" },
  ],
  socials: [
    { name: "Instagram", href: "https://instagram.com", handle: "@vapepuffs" },
    { name: "X", href: "https://x.com", handle: "@vapepuffs" },
    { name: "YouTube", href: "https://youtube.com", handle: "/vapepuffs" },
    { name: "Reddit", href: "https://reddit.com", handle: "r/vapepuffs" },
  ],
  minimumAge: 18,
  freeShippingThreshold: 25,
  currency: "GBP",
  currencySymbol: "£",
} as const;

export const trustPoints = [
  {
    title: "Same-day dispatch",
    body: "Order before 15:00 on a working day and it leaves the Harris Street unit that afternoon.",
    icon: "truck",
  },
  {
    title: "Batch-coded liquids",
    body: "Every bottle carries a code that resolves to its own lab report. No exceptions.",
    icon: "flask",
  },
  {
    title: "Authenticity checked",
    body: "Coils and cells are bought direct or through authorised distribution, and we publish the paperwork.",
    icon: "shield",
  },
  {
    title: "Humans on support",
    body: "Live chat and phone answered by people who vape, from 09:00 to 18:00 on weekdays.",
    icon: "chat",
  },
];

export const storeNav = [
  { label: "Shop all", href: "/shop" },
  { label: "New in", href: "/shop?sort=newest" },
  { label: "Deals", href: "/shop/bundles-deals" },
  { label: "Guides", href: "/blog" },
  { label: "Help", href: "/faq" },
];

export const footerColumns = [
  {
    title: "Shop",
    links: [
      { label: "All products", href: "/shop" },
      { label: "Devices & mods", href: "/shop/devices" },
      { label: "Disposables", href: "/shop/disposables" },
      { label: "E-liquids", href: "/shop/e-liquids" },
      { label: "Coils & pods", href: "/shop/coils-and-pods" },
      { label: "Bundles & deals", href: "/shop/bundles-deals" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Shipping & delivery", href: "/shipping" },
      { label: "Returns & refunds", href: "/returns" },
      { label: "Track your order", href: "/track-order" },
      { label: "Contact us", href: "/contact" },
      { label: "Wholesale", href: "/wholesale" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About VapePuffs", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Guides & reviews", href: "/blog" },
      { label: "Store locator", href: "/stores" },
      { label: "eCommerce services", href: "/services" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Age verification", href: "/age-verification" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of sale", href: "/terms" },
      { label: "Cookie policy", href: "/privacy#cookies" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
];
