export type PostSection = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
  callout?: string;
};

export type Post = {
  slug: string;
  title: string;
  category: "Guides" | "Reviews" | "Switching" | "Science" | "Company";
  excerpt: string;
  author: string;
  authorRole: string;
  initials: string;
  date: string;
  readMinutes: number;
  hue: number;
  featured: boolean;
  sections: PostSection[];
};

export const posts: Post[] = [
  {
    slug: "first-two-weeks-switching",
    title: "The first two weeks: what actually goes wrong when you switch",
    category: "Switching",
    excerpt:
      "Most people who go back to cigarettes do it inside fourteen days, and almost always for one of four reasons. Here they are, with what to do about each.",
    author: "Hannah Doyle",
    authorRole: "Head of Customer Experience",
    initials: "HD",
    date: "2026-08-04",
    readMinutes: 9,
    hue: 268,
    featured: true,
    sections: [
      {
        paragraphs: [
          "We have handled something in the order of forty thousand support conversations. A meaningful slice of them come from people in their first fortnight, and the pattern is remarkably consistent. Four problems account for the overwhelming majority of people who give up on vaping and go back to smoking, and none of the four is hard to fix — they are just rarely explained at the point of sale.",
          "None of this is medical advice. It is a summary of what our team has watched happen, repeatedly, across three years.",
        ],
      },
      {
        heading: "1. The nicotine strength is too low",
        paragraphs: [
          "This is by far the most common. Someone smoking twenty a day buys a 10mg salt because 20mg sounded like a lot, then spends the next four days vaping constantly and still feeling like something is missing. That feeling is the withdrawal the device was supposed to be handling.",
          "If you were a pack-a-day smoker, start at 20mg salt in a pod device. You can step down later, and stepping down is easy. Starting too low and white-knuckling it is how people end up back at the corner shop on day nine.",
        ],
        callout:
          "Rough guide: 20+ a day → 20mg salt. 10–20 a day → 10mg salt. Under 10 → 10mg salt or 6mg freebase.",
      },
      {
        heading: "2. The device is wrong for the draw you are used to",
        paragraphs: [
          "Cigarettes are a mouth-to-lung product: you draw into your mouth, then inhale. Most big, cloudy vape devices are direct-to-lung, which feels completely alien if you have smoked for twenty years. People try one, find it uncomfortable, and conclude that vaping is not for them.",
          "For the first month, use a pod system with a tight airflow setting and a 1.0Ω or higher coil. It will feel much more like what you are used to. Cloud chasing, if you ever want it, can wait.",
        ],
      },
      {
        heading: "3. Nobody explained priming",
        paragraphs: [
          "A dry hit — that sharp, acrid, back-of-the-throat burn from firing a coil with dry cotton — is genuinely unpleasant, and a lot of people take it as evidence that vaping is unpleasant in general. It is not. It is a five-minute setup step that was skipped.",
          "Put five drops of liquid directly onto each visible wicking port on a new coil. Fill the tank or pod. Then put it down and leave it alone for five full minutes. Every time. This single habit will roughly double your coil life and eliminate almost every burnt taste you would otherwise get.",
        ],
      },
      {
        heading: "4. The flavour is a tobacco flavour",
        paragraphs: [
          "It feels intuitive to pick tobacco, and it is very often a mistake. Vape tobacco flavours do not taste like a cigarette — they taste like an approximation of one, and the gap between the two is distracting in a way that a strawberry flavour simply is not. Several of our advisors switched successfully only after abandoning tobacco liquids entirely.",
          "Buy three different flavours in your first order. Fruit, menthol, and one dessert. They are four pounds each. Finding the one you actually enjoy matters more than any hardware decision you will make.",
        ],
      },
      {
        heading: "What the second week looks like",
        paragraphs: [
          "Assuming you have got the four above right, week two is usually where it stops feeling like an effort. Cravings become intermittent rather than constant, and most people find their nicotine consumption drifting down without deliberately managing it. That is the point at which stepping the strength down starts to make sense — but not before.",
        ],
        list: [
          "Keep the device charged and with you. An empty battery at 3pm is a relapse risk.",
          "Buy a second device before you need one. Hardware fails at inconvenient times.",
          "Keep spare coils in the house. Running out is a common relapse trigger.",
          "Do not step down strength until cravings are genuinely intermittent.",
        ],
      },
    ],
  },
  {
    slug: "coil-life-explained",
    title: "Why your coils die in four days (and how to get three weeks)",
    category: "Guides",
    excerpt:
      "Coil life is not luck. It is priming, wattage, and — more than anything else — how much sucralose is in your liquid.",
    author: "Marcus Oyelaran",
    authorRole: "Design Lead",
    initials: "MO",
    date: "2026-07-21",
    readMinutes: 7,
    hue: 32,
    featured: true,
    sections: [
      {
        paragraphs: [
          "A mesh coil should last ten days to three weeks. If yours is dying in four, something specific is happening, and it is almost certainly one of the three things below.",
        ],
      },
      {
        heading: "Sweetener is the main culprit",
        paragraphs: [
          "Sucralose does not vapourise cleanly. It caramelises onto the coil, building a dark crust that insulates the wire from the cotton and progressively kills flavour. Heavily sweetened dessert and candy liquids will gum a mesh coil in three to five days no matter what else you do right.",
          "This is not a defect in the liquid or the coil — it is chemistry. If you want a fortnight out of your coils, the single most effective change is moving to a less sweetened flavour. Our unsweetened fruit and menthol lines routinely run two to three weeks in the same hardware.",
        ],
      },
      {
        heading: "Priming, again",
        paragraphs: [
          "Firing a coil before the cotton is saturated scorches it immediately, and a scorched coil never recovers. Five drops per wicking port, fill, wait five minutes. Then start twenty per cent below the rated wattage for the first tank and work up.",
        ],
      },
      {
        heading: "Running above the rated wattage",
        paragraphs: [
          "The wattage range printed on a coil is not a suggestion. Running a 0.2Ω mesh rated at 45–65W up at 80W will produce more vapour and shorten its life by more than half, because the cotton cannot wick fast enough to keep up with the evaporation rate. The result is a partial dry burn on every draw.",
        ],
        callout:
          "If the vapour tastes slightly harsh at the top of a long draw, you are outrunning the wick. Drop five watts.",
      },
      {
        heading: "Things that do not matter as much as people think",
        list: [
          "Coil brand, provided it is authentic. Counterfeits are a real problem; genuine coils from different manufacturers perform broadly similarly.",
          "VG/PG ratio, within reason. Very high VG in a tight MTL coil will struggle, but 70/30 is fine in almost everything.",
          "Letting a tank run low. It is not ideal, but it is a smaller factor than sweetener by a wide margin.",
          "Coloured liquids. Dark liquid is usually oxidised vanillin, which is harmless and unrelated to coil life.",
        ],
      },
    ],
  },
  {
    slug: "salts-vs-freebase",
    title: "Nicotine salts versus freebase, without the marketing",
    category: "Science",
    excerpt:
      "The same molecule, buffered differently. What that actually changes, and which one belongs in your device.",
    author: "Ines Karlsen",
    authorRole: "Chief Operating Officer",
    initials: "IK",
    date: "2026-06-30",
    readMinutes: 6,
    hue: 152,
    featured: false,
    sections: [
      {
        paragraphs: [
          "Nicotine salt is not a different nicotine. It is the same molecule with benzoic acid added, which lowers the pH of the solution. That single change has three consequences worth understanding, and a lot of consequences that marketing departments have invented.",
        ],
      },
      {
        heading: "What actually changes",
        list: [
          "Throat harshness drops sharply. 20mg salt is comfortable; 20mg freebase in the same device is not.",
          "Absorption is faster, so it satisfies a craving more like a cigarette does.",
          "Vapour production is lower at the same strength, because salts are used in higher-resistance, lower-power devices.",
        ],
      },
      {
        heading: "Which to use",
        paragraphs: [
          "Salts belong in pod systems and MTL kits at 10mg or 20mg. Freebase belongs in sub-ohm tanks at 3mg or 6mg. Putting 20mg salt in a 0.15Ω mesh coil at 70W is genuinely unpleasant and, at that power, delivers an unreasonable amount of nicotine per draw. Putting 3mg freebase in a tight pod will leave you unsatisfied.",
          "That is essentially the whole decision. Device power determines nicotine type, not the other way round.",
        ],
        callout: "High power → low strength freebase. Low power → high strength salt. There is no third case.",
      },
      {
        heading: "What does not change",
        paragraphs: [
          "Salts are not smoother because they are 'natural', are not gentler on your lungs, and do not contain less nicotine per milligram. A 20mg salt and a 20mg freebase contain identical nicotine by weight. Anyone telling you otherwise is selling something.",
        ],
      },
    ],
  },
  {
    slug: "disposables-vs-refillable-cost",
    title: "The real cost of disposables versus a refillable pod",
    category: "Guides",
    excerpt:
      "We ran the numbers over twelve months at three usage levels. The gap is larger than most people expect.",
    author: "Owen Bennett",
    authorRole: "Marketing Director",
    initials: "OB",
    date: "2026-05-18",
    readMinutes: 5,
    hue: 200,
    featured: false,
    sections: [
      {
        paragraphs: [
          "Disposables are excellent at removing friction and terrible at cost per millilitre. Here is the arithmetic, using our own prices and assuming moderate use of about 3ml of liquid a day.",
        ],
      },
      {
        heading: "Disposables",
        paragraphs: [
          "At 3ml a day, an 8,000-puff device holding 16ml lasts a little over five days. At £11.99, that is roughly £2.30 a day, or about £840 a year.",
        ],
      },
      {
        heading: "Refillable pod system",
        paragraphs: [
          "A device costs £35 once. Liquid at 3ml a day means roughly nine 10ml bottles a month at £4.49, or about £40. Pods run around £9 a month. Call it £49 a month, or £623 a year including the device in year one and £588 in every year after.",
          "So the saving is a bit over £200 in the first year and closer to £250 thereafter. Meaningful, but not the ten-times difference that gets quoted online.",
        ],
        callout:
          "The bigger argument for refillables is control: you pick the strength and the flavour independently, and you can step nicotine down gradually.",
      },
      {
        heading: "Where disposables still make sense",
        list: [
          "As a backup device that will still work after three months in a drawer.",
          "For occasional or social use where 60ml of liquid would go stale before you finished it.",
          "For trying a flavour family before committing to a bottle.",
          "For the first week of switching, when reducing every possible source of friction genuinely matters.",
        ],
      },
    ],
  },
  {
    slug: "titan-200-long-term-review",
    title: "Six months with the Titan 200: a long-term review",
    category: "Reviews",
    excerpt:
      "We put four Titan 200 units through a six-month test — daily use, deliberate abuse, and a drop test we did not plan.",
    author: "Dev Sharma",
    authorRole: "Operations Manager",
    initials: "DS",
    date: "2026-04-09",
    readMinutes: 8,
    hue: 20,
    featured: false,
    sections: [
      {
        paragraphs: [
          "Launch reviews tell you how a device feels in week one, which is the week it is least likely to disappoint. We keep four units of anything we stock heavily and use them for six months before writing anything down.",
        ],
      },
      {
        heading: "Output stability",
        paragraphs: [
          "Set to 70W, all four units held between 68.4W and 70.2W across a full cell discharge — that is genuinely good, and better than the two competing mods we tested alongside it, both of which sagged below 62W once the cells dropped under 3.6V.",
        ],
      },
      {
        heading: "What wore out",
        list: [
          "The battery door magnets weakened noticeably on two of four units by month five. Still functional, just less confident.",
          "The leather inlay on one unit lifted at a corner after repeated pocket carry.",
          "The 510 spring stayed firm on all four, which is the failure we were most expecting.",
          "Screen brightness and colour were unchanged.",
        ],
      },
      {
        heading: "The drop test we did not plan",
        paragraphs: [
          "One unit went off a warehouse mezzanine onto concrete from about two and a half metres. The battery door popped, both cells ejected, and the mod fired normally once reassembled with a cosmetic dent in one corner. That is a better outcome than we expected and consistent with the IP54 rating being more than a sticker.",
        ],
        callout: "Verdict after six months: still the mod we recommend at this price. 4.9 stands.",
      },
    ],
  },
  {
    slug: "how-we-verify-puff-counts",
    title: "How we verify puff counts (and why ours are lower)",
    category: "Company",
    excerpt:
      "Our published numbers are often below the manufacturer's. Here is the machine, the method and the reason.",
    author: "Ines Karlsen",
    authorRole: "Chief Operating Officer",
    initials: "IK",
    date: "2026-03-02",
    readMinutes: 6,
    hue: 300,
    featured: false,
    sections: [
      {
        paragraphs: [
          "If you compare our product pages against the boxes those products come in, you will sometimes find our number is lower. That is deliberate and it costs us sales, so it is worth explaining.",
        ],
      },
      {
        heading: "The method",
        list: [
          "Three units per SKU, drawn at random from received stock rather than supplied by the manufacturer.",
          "A puff machine set to a three-second draw at 55ml per puff, which is the common industry test condition.",
          "Puffs counted until either the device cuts out or flavour drops below a threshold on a blind panel assessment.",
          "We take the lowest of the three results and round down to the nearest 500.",
        ],
      },
      {
        heading: "Why the numbers differ",
        paragraphs: [
          "Manufacturer figures are usually derived from liquid volume divided by an assumed consumption per puff, which produces a theoretical maximum rather than a lived experience. It is not necessarily dishonest — it is just measuring something other than what you care about.",
          "Our figure answers a narrower question: how many usable puffs did three real units off our own shelf actually deliver. Where those two numbers disagree, we publish ours and note the manufacturer's claim alongside it.",
        ],
        callout:
          "Every verification result, including the ones where the manufacturer's claim held up, is available on request.",
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const postCategories = Array.from(new Set(posts.map((p) => p.category)));
export const featuredPosts = posts.filter((p) => p.featured);
