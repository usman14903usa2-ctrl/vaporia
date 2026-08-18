export type PolicySection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
};

export type Policy = {
  slug: string;
  title: string;
  eyebrow: string;
  lead: string;
  updated: string;
  hue: number;
  sections: PolicySection[];
};

export const policies: Record<string, Policy> = {
  shipping: {
    slug: "shipping",
    title: "Shipping & delivery",
    eyebrow: "Help",
    lead: "What it costs, how fast it moves, and why somebody has to sign for it.",
    updated: "2026-07-01",
    hue: 200,
    sections: [
      {
        id: "options",
        heading: "Delivery options",
        paragraphs: [
          "All orders ship from our own unit in Manchester. We do not drop-ship and we do not use third-party fulfilment, which is why we can be specific about timings.",
        ],
        table: {
          head: ["Service", "Cost", "Arrives", "Cut-off"],
          rows: [
            ["Standard tracked", "£2.95 — free over £25", "2 – 3 working days", "15:00 Mon – Fri"],
            ["Next working day", "£4.95", "Next working day", "15:00 Mon – Fri"],
            ["Saturday tracked", "£7.50", "Saturday", "15:00 Friday"],
            ["Click & collect", "Free", "Same day from 16:00", "14:00, Manchester shop"],
          ],
        },
      },
      {
        id: "dispatch",
        heading: "When your order leaves us",
        paragraphs: [
          "Orders placed before 15:00 Monday to Friday are picked, packed and handed to the courier the same afternoon. Anything after that, or over a weekend or bank holiday, goes out on the next working day.",
          "You will receive a dispatch email with a tracking number at the point the courier scans the label into their network — not when we generate it. Some retailers send the email at label creation, which makes their dispatch figures look better and tells you nothing useful.",
        ],
      },
      {
        id: "signature",
        heading: "Age-verified signature",
        paragraphs: [
          "Every parcel containing nicotine requires a signature from someone aged 18 or over at the delivery address. The courier will not leave it in a safe place, in a porch, or with a neighbour, and we cannot override this on your behalf. It is a legal requirement rather than a delivery preference.",
          "If nobody is in, the courier will attempt delivery again the next working day and then hold the parcel at a local depot or access point for seven days. After that it comes back to us and we will refund the goods, though not the original postage.",
        ],
      },
      {
        id: "areas",
        heading: "Where we deliver",
        paragraphs: [
          "We ship to all UK addresses including the Highlands, Islands, Northern Ireland, the Isle of Man and the Channel Islands. Remote postcodes may add one working day and are excluded from the next-day service, which the checkout will tell you before you pay.",
          "We ship to BFPO addresses. We cannot ship to PO Boxes, because the signature requirement means a specific named person has to accept the parcel.",
          "We do not currently ship outside the United Kingdom. Nicotine products face materially different rules in every destination and we would rather not guess at them on your behalf.",
        ],
      },
      {
        id: "batteries",
        heading: "Lithium cells and air freight",
        paragraphs: [
          "Loose 18650 and 21700 cells are classed as dangerous goods and travel by road only. This does not change the cost, but it does mean orders containing loose cells are excluded from Saturday delivery and may take one extra day to Northern Ireland and the Islands.",
          "Cells always ship in a protective case. Never carry a bare cell loose in a pocket or bag with keys or coins.",
        ],
      },
      {
        id: "problems",
        heading: "If something goes wrong",
        paragraphs: [
          "If tracking has not updated for three working days, email us with your order number. We will open a claim with the courier and dispatch a replacement immediately rather than making you wait for their investigation to conclude — that typically takes a fortnight and there is no reason for you to be the one absorbing it.",
          "If a parcel arrives damaged, photograph it before opening where you can, and tell us within 48 hours. We will replace it.",
        ],
      },
    ],
  },

  returns: {
    slug: "returns",
    title: "Returns & refunds",
    eyebrow: "Help",
    lead: "Thirty days on sealed goods, twelve months of warranty on hardware, and a clear list of what we cannot take back.",
    updated: "2026-07-01",
    hue: 340,
    sections: [
      {
        id: "window",
        heading: "Your 30-day window",
        paragraphs: [
          "You can return any unopened, unused item in its original sealed packaging within 30 days of delivery for a full refund. This is more generous than the 14-day statutory cooling-off period and it sits on top of your legal rights rather than replacing them.",
          "Start a return by emailing us with your order number. We will send a prepaid label. If the return is because we made a mistake — wrong item, wrong resistance, damaged in transit — we cover postage both ways. If you simply changed your mind, return postage is £2.95, deducted from the refund.",
        ],
      },
      {
        id: "excluded",
        heading: "What we cannot accept back",
        list: [
          "E-liquid where the tamper seal has been broken. Once opened we cannot resell it and, for straightforward hygiene reasons, we will not.",
          "Coils and pods that have been fitted or wetted.",
          "Batteries that have been charged, fitted or removed from their case.",
          "Clearance and final-sale lines, which are flagged as such on the product page before you buy.",
          "Mystery boxes. The price reflects the fact that you cannot choose or return the contents.",
        ],
        paragraphs: [
          "None of these exclusions apply if the item is faulty. A faulty product is a faulty product regardless of whether you opened it.",
        ],
      },
      {
        id: "faulty",
        heading: "Faulty items and warranty",
        paragraphs: [
          "All hardware carries a 12-month manufacturer warranty which we administer ourselves. You do not have to contact the brand — that is our job, and it is the part most retailers quietly push back onto the customer.",
          "Email us with your order number and a short description of the fault. A short video is enormously helpful and often saves a round trip entirely. We will send a prepaid label, test the unit, and either repair or replace it. End-to-end turnaround is usually five to seven working days.",
          "Coils and pods are consumables and are not covered by warranty for normal wear. A coil that arrives dead out of the packet is a different matter and we will replace it without argument.",
        ],
      },
      {
        id: "refunds",
        heading: "How refunds work",
        paragraphs: [
          "We process refunds within one working day of the return arriving with us, back to the original payment method. Your bank then takes a further three to five working days to show it, which is outside our control.",
          "We will email you the moment we process it so that you have a timestamp to work from if you need to chase your bank.",
          "Reward points earned on a refunded order are removed from your balance at the same time.",
        ],
      },
      {
        id: "flavour",
        heading: "If a flavour is not what we described",
        paragraphs: [
          "This is the one genuinely subjective case, and we treat it generously. If a bottle does not taste like the description on our product page, tell us. We are not going to argue about your palate — we will refund or swap it, and if enough people say the same thing about the same juice we will rewrite the description or stop stocking it.",
        ],
      },
    ],
  },

  privacy: {
    slug: "privacy",
    title: "Privacy policy",
    eyebrow: "Legal",
    lead: "What we collect, why we collect it, how long we keep it and who else sees it.",
    updated: "2026-06-15",
    hue: 268,
    sections: [
      {
        id: "who",
        heading: "Who we are",
        paragraphs: [
          "VapePuffs Retail Ltd. (company number 11482093), Subunit 5, 10-16 Harris St, Manchester M8 8EG, is the data controller for personal data collected through vapepuffs.co.uk. You can reach our data protection contact at vapesquadebay@gmail.com.",
        ],
      },
      {
        id: "collect",
        heading: "What we collect",
        list: [
          "Account data: name, email address, password hash, and marketing preferences.",
          "Order data: delivery address, phone number, items purchased, and payment method type — never the full card number, which never touches our servers.",
          "Age verification data: a pass or fail result, the date of the check, and the last four characters of any document reference.",
          "Technical data: IP address, browser and device type, and pages viewed, used for security and for understanding what is broken.",
          "Support data: the contents of chats, emails and call notes.",
        ],
      },
      {
        id: "age",
        heading: "Age verification specifically",
        paragraphs: [
          "We are legally obliged to confirm that customers are 18 or over. At checkout we submit your name, address and date of birth to a third-party verification provider, which checks it against electoral roll and credit reference data. This is not a credit check and has no effect on your credit score or file.",
          "If the automatic check does not pass, we ask for a photograph of a passport, driving licence or PASS-accredited card. That image is reviewed by a person, and it is deleted from our systems within 72 hours of the check completing. We retain only the result, the date and the last four characters of the reference.",
        ],
      },
      {
        id: "why",
        heading: "Why we are allowed to hold it",
        list: [
          "To perform our contract with you: order processing, delivery, returns and support.",
          "To meet a legal obligation: age verification, tax records, and product traceability.",
          "For our legitimate interests: fraud prevention, site security, and improving the shop — balanced against your rights, and never in a way we would be embarrassed to explain.",
          "With your consent: marketing emails, which you can withdraw at any time in one click.",
        ],
      },
      {
        id: "retention",
        heading: "How long we keep it",
        table: {
          head: ["Data", "Retained for"],
          rows: [
            ["Order and invoice records", "6 years (HMRC requirement)"],
            ["Age verification result", "6 years, alongside the order"],
            ["Age verification document image", "72 hours, then deleted"],
            ["Account details", "Until you delete the account"],
            ["Marketing consent record", "3 years after last activity"],
            ["Support conversations", "24 months"],
            ["Analytics data", "14 months"],
          ],
        },
      },
      {
        id: "sharing",
        heading: "Who else sees it",
        paragraphs: [
          "We share the minimum necessary with: our couriers (name, address, phone for delivery), our payment processor, our age verification provider, our email platform, and our hosting and analytics providers. All are bound by contract to process data only on our instructions.",
          "We do not sell personal data. We do not share it with data brokers. We do not run advertising pixels that build cross-site profiles — partly on principle, and partly because nicotine advertising restrictions make most of that pointless for us anyway.",
        ],
      },
      {
        id: "cookies",
        heading: "Cookies",
        list: [
          "Strictly necessary: session, basket contents, age gate acknowledgement, security tokens. These cannot be switched off.",
          "Analytics: first-party, aggregated, and only set if you accept. We use them to find broken pages, not to follow you.",
          "We set no third-party advertising cookies at all.",
        ],
      },
      {
        id: "rights",
        heading: "Your rights",
        paragraphs: [
          "You have the right to access, correct, delete, restrict or port your data, and to object to processing based on legitimate interests. Email us and we will respond within 30 days, usually within seven.",
          "If you are unhappy with how we have handled a request, you can complain to the Information Commissioner's Office at ico.org.uk. We would rather you told us first, but it is your call.",
        ],
      },
    ],
  },

  terms: {
    slug: "terms",
    title: "Terms of sale",
    eyebrow: "Legal",
    lead: "The agreement between you and VapePuffs Retail Ltd. when you place an order.",
    updated: "2026-06-15",
    hue: 32,
    sections: [
      {
        id: "eligibility",
        heading: "Who can buy",
        paragraphs: [
          "You must be 18 or over and resident in the United Kingdom to purchase from this site. This applies to every product we sell, including zero-nicotine liquids and accessories that contain no nicotine at all. We will not make exceptions with parental consent.",
          "Placing an order confirms that you are buying for yourself and not for resale unless you hold a wholesale account with us. It is a criminal offence to buy nicotine products on behalf of someone under 18.",
        ],
      },
      {
        id: "contract",
        heading: "When the contract forms",
        paragraphs: [
          "Your order is an offer to buy. The contract forms when we send the dispatch confirmation, not when you pay. If we cannot fulfil an order — an age check fails, stock is wrong, or pricing was displayed incorrectly — we will cancel and refund in full without further liability.",
        ],
      },
      {
        id: "pricing",
        heading: "Prices and payment",
        paragraphs: [
          "All prices include VAT at the prevailing rate and exclude delivery, which is shown at checkout before payment. We accept Visa, Mastercard, American Express, Apple Pay and Google Pay. Wholesale accounts may pay by bank transfer on agreed terms.",
          "We do not accept PayPal. Their acceptable use policy prohibits nicotine products, and accounts using it get frozen mid-order, which helps nobody.",
          "If an item is listed at an obviously incorrect price, we reserve the right to cancel the order and refund you rather than honour it. We will always tell you promptly rather than quietly shipping something else.",
        ],
      },
      {
        id: "product-info",
        heading: "Product information",
        paragraphs: [
          "We describe products as accurately as we can, and where our own testing disagrees with a manufacturer's claim we publish ours. Puff counts are measured at a three-second draw on three units and rounded down; real-world results vary with draw length and technique.",
          "Colours shown on screen are indicative. Flavour descriptions are subjective by nature — see the returns policy for how we handle a flavour that does not match its description.",
          "Nothing on this site is medical advice. Our products are consumer nicotine products, not licensed smoking-cessation medicines.",
        ],
      },
      {
        id: "safety",
        heading: "Safe use",
        list: [
          "Nicotine is an addictive substance and is toxic in concentrated form. Keep all products out of reach of children and animals.",
          "Not suitable for non-smokers, people under 18, or anyone who is pregnant or breastfeeding.",
          "Use only batteries and chargers rated for your device. Never carry loose cells in a pocket with metal objects.",
          "Stop using a product and contact us if it becomes hot, swells, or produces a burning taste that a new coil does not fix.",
        ],
      },
      {
        id: "liability",
        heading: "Liability",
        paragraphs: [
          "We do not exclude or limit liability for death or personal injury caused by our negligence, for fraud, or for anything else that cannot lawfully be limited. Subject to that, our total liability for any order is limited to the amount you paid for it.",
          "We are not liable for losses that were not foreseeable, or for losses arising from use of a product contrary to its instructions or to the safety guidance above.",
        ],
      },
      {
        id: "law",
        heading: "Governing law",
        paragraphs: [
          "These terms are governed by the law of England and Wales, and disputes fall to the courts of England and Wales. Nothing here affects your statutory rights as a consumer under the Consumer Rights Act 2015.",
        ],
      },
    ],
  },

  accessibility: {
    slug: "accessibility",
    title: "Accessibility",
    eyebrow: "Legal",
    lead: "What we hold ourselves to, where we currently fall short, and how to tell us when we have got it wrong.",
    updated: "2026-05-20",
    hue: 152,
    sections: [
      {
        id: "standard",
        heading: "The standard we work to",
        paragraphs: [
          "We aim to meet WCAG 2.2 Level AA across the whole storefront, and we commission an external audit annually rather than relying on our own judgement. The most recent audit was completed in March 2026.",
          "Accessibility is part of the definition of done for every piece of work here. It is not a phase at the end, and it is not something we fix only when somebody complains.",
        ],
      },
      {
        id: "done",
        heading: "What is in place",
        list: [
          "Full keyboard operability, with a visible focus indicator on every interactive element.",
          "A skip link to the main content on every page.",
          "Semantic headings, landmarks and labelled form fields throughout.",
          "Text contrast of at least 4.5:1 for body copy and 3:1 for large text and interface components.",
          "Alternative text on meaningful images; decorative graphics are hidden from assistive technology.",
          "Layouts that reflow to 320px and remain usable at 200% zoom.",
          "No content that relies solely on colour to convey meaning.",
        ],
      },
      {
        id: "gaps",
        heading: "Where we currently fall short",
        list: [
          "The price range slider in the shop filters is difficult to operate precisely with a keyboard. A numeric input alternative is in progress.",
          "Two older guide articles contain tables that do not have proper header associations.",
          "Some third-party payment iframes at checkout are outside our control and have not been independently audited.",
        ],
        paragraphs: [
          "We would rather list these than pretend they do not exist. All three are scheduled for the current quarter.",
        ],
      },
      {
        id: "report",
        heading: "Tell us when we get it wrong",
        paragraphs: [
          "If any part of this site prevents you from doing something, email us with the page and what happened. We aim to acknowledge within two working days and to give you a fix date or a workaround within ten.",
          "If you cannot use the site to place an order, phone us and we will take it over the phone, at the online price, with free delivery.",
        ],
      },
    ],
  },

  "age-verification": {
    slug: "age-verification",
    title: "Age verification policy",
    eyebrow: "Legal",
    lead: "Why we check, what we check against, what we keep, and what happens if the automatic check does not pass.",
    updated: "2026-06-15",
    hue: 20,
    sections: [
      {
        id: "law",
        heading: "The legal position",
        paragraphs: [
          "It is illegal in the United Kingdom to sell nicotine-containing products to anyone under 18, and the legal responsibility for getting that right sits with the retailer rather than the customer. We apply the same restriction to zero-nicotine products and to accessories, because a bright line is easier to enforce than a judgement call.",
          "We operate a Challenge 25 policy in our retail shop: if you look under 25, you will be asked for identification even if you are 30.",
        ],
      },
      {
        id: "online",
        heading: "How the online check works",
        paragraphs: [
          "At the age gate on entry, we ask you to confirm you are over 18. That is an acknowledgement, not a verification, and it is not what we rely on.",
          "The real check happens at checkout. We submit your name, address and date of birth to a regulated third-party verification provider, which checks them against electoral roll and credit reference data. It is a soft, non-scoring check: it does not appear as a credit application and has no effect on your credit file.",
          "For the large majority of customers this passes silently in under two seconds and you will not notice it happened.",
        ],
      },
      {
        id: "manual",
        heading: "If the automatic check does not pass",
        paragraphs: [
          "A failed automatic check usually means nothing more than that you have recently moved, are not on the electoral roll, or are young enough to have a thin credit file. It is not an accusation.",
          "You will be asked to upload a photograph of a passport, a photocard driving licence, or a PASS-accredited proof-of-age card. A member of our team reviews it — not an algorithm — usually within two working hours during opening times.",
        ],
      },
      {
        id: "keep",
        heading: "What we keep afterwards",
        list: [
          "A pass or fail result.",
          "The date the check was carried out.",
          "The last four characters of the document reference, where a document was used.",
        ],
        paragraphs: [
          "We do not keep the image. It is deleted within 72 hours of the check completing. We do not keep your full date of birth beyond the derived over-18 flag, and we do not keep the full document number.",
          "Once your account has a passed check on it, future orders go through without repeating the process.",
        ],
      },
      {
        id: "delivery",
        heading: "At the door",
        paragraphs: [
          "Every nicotine parcel requires an age-verified signature from someone 18 or over. Couriers are instructed not to leave parcels in a safe place, in a porch, or with a neighbour, and we cannot override that instruction for you.",
          "If the person at the door looks under 25, the courier will ask for identification. If it is not produced, the parcel comes back to us.",
        ],
      },
      {
        id: "under18",
        heading: "If you are under 18",
        paragraphs: [
          "We will not sell to you, and no amount of correspondence will change that. If you are trying to stop smoking and you are under 18, your GP and your local stop-smoking service can help, free of charge and without involving your parents if you would rather they were not.",
        ],
      },
    ],
  },
};

export const getPolicy = (slug: string) => policies[slug];
