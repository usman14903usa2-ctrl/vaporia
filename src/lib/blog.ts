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
      "People who go back to cigarettes often do it inside the first fortnight, and usually for one of four reasons. Here they are, with what to do about each.",
    author: "The VapePuffs team",
    authorRole: "VapePuffs",
    initials: "VP",
    date: "2026-08-04",
    readMinutes: 9,
    hue: 268,
    featured: true,
    sections: [
      {
        paragraphs: [
          "A meaningful share of the questions we get come from people in their first fortnight, and the pattern is fairly consistent. Four problems account for most of the people we hear from who give up on vaping and go back to smoking, and none of the four is hard to fix — they are just rarely explained at the point of sale.",
          "None of this is medical advice. It is a summary of what our team hears from customers, and of what tends to help.",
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
          "It feels intuitive to pick tobacco, and it is very often a mistake. Vape tobacco flavours do not taste like a cigarette — they taste like an approximation of one, and the gap between the two is distracting in a way that a strawberry flavour simply is not. Plenty of people only get on with vaping after abandoning tobacco liquids entirely.",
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
    author: "The VapePuffs team",
    authorRole: "VapePuffs",
    initials: "VP",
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
          "This is not a defect in the liquid or the coil — it is chemistry. If you want a fortnight out of your coils, the single most effective change is moving to a less sweetened flavour. Unsweetened fruit and menthol liquids generally last considerably longer in the same hardware.",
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
    author: "The VapePuffs team",
    authorRole: "VapePuffs",
    initials: "VP",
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
      "A worked example using our own prices, so you can run it against your own habit.",
    author: "The VapePuffs team",
    authorRole: "VapePuffs",
    initials: "VP",
    date: "2026-05-18",
    readMinutes: 5,
    hue: 200,
    featured: false,
    sections: [
      {
        paragraphs: [
          "Disposables are excellent at removing friction and terrible at cost per millilitre. Here is the arithmetic, using our own prices and assuming moderate use of about 3ml of liquid a day. Your own numbers will differ.",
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
    slug: "choosing-a-dual-battery-mod",
    title: "Choosing a dual-battery mod: what actually matters",
    category: "Guides",
    excerpt:
      "Wattage numbers on the box tell you very little. These are the things worth checking, and the parts that tend to give out first.",
    author: "The VapePuffs team",
    authorRole: "VapePuffs",
    initials: "VP",
    date: "2026-04-09",
    readMinutes: 6,
    hue: 20,
    featured: false,
    sections: [
      {
        paragraphs: [
          "Every regulated mod on the market advertises a maximum wattage, and almost nobody runs one at its maximum. The number on the box is close to the least useful spec on the page. Here is what we would look at instead.",
        ],
      },
      {
        heading: "Output stability, not peak output",
        paragraphs: [
          "What matters is whether the board holds your set wattage as the cells discharge. A mod that delivers 70W at 4.2V and 60W at 3.6V will feel like it is getting weaker through the day, and you will keep nudging the wattage up to compensate. Reviews that measure output across a full discharge are worth more than any spec sheet.",
        ],
      },
      {
        heading: "The parts that wear out",
        list: [
          "Battery door magnets, which weaken with repeated opening and eventually stop holding confidently.",
          "The 510 spring, which loses tension and causes intermittent contact with heavier tanks.",
          "Any leather or vinyl inlay, which lifts at the corners with pocket carry.",
          "The USB-C port, if you charge in the device rather than in an external charger.",
        ],
        paragraphs: [
          "None of these are dealbreakers, but they are the failure points to ask about when someone tells you a mod has lasted them two years.",
        ],
      },
      {
        heading: "Cells matter more than the mod",
        paragraphs: [
          "A good board with tired cells performs worse than a mediocre board with fresh ones. Buy authentic cells from a reputable source, keep them in a case, replace them when the internal resistance climbs, and never mix cells of different ages in a dual-battery device.",
        ],
        callout:
          "If you take one thing from this: charge in an external charger with per-cell diagnostics rather than through the mod.",
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const postCategories = Array.from(new Set(posts.map((p) => p.category)));
export const featuredPosts = posts.filter((p) => p.featured);
