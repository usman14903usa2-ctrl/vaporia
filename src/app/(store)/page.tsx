import Link from "next/link";
import { categories } from "@/lib/categories";
import { featured, newArrivals, onSale, products, categoryProductCount } from "@/lib/products";
import { trustPoints, site } from "@/lib/site";
import { topFaqs } from "@/lib/faq";
import { posts } from "@/lib/blog";
import { ProductCard } from "@/components/store/ProductCard";
import { ProductArt } from "@/components/ui/ProductArt";
import { Accordion } from "@/components/ui/Accordion";
import { NewsletterForm } from "@/components/store/NewsletterForm";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/ui/Primitives";
import { money, shortDate } from "@/lib/format";

const icons: Record<string, React.ReactNode> = {
  truck: <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z M7 19a2 2 0 1 0 0-.01M18 19a2 2 0 1 0 0-.01" />,
  flask: <path d="M9 3h6M10 3v6L5 19a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 19l-5-10V3M7.5 14h9" />,
  shield: <path d="M12 3l8 3v6c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V6zM9 12l2 2 4-4" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
};

export default function HomePage() {
  const hero = products.find((p) => p.slug === "nimbus-x2-pod-system")!;
  const featuredDeal = onSale.find((p) => p.slug === "titan-200-dual-mod")!;

  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="relative overflow-hidden">
        <div className="container-x relative grid items-center gap-14 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" />
              Same-day dispatch before 15:00 · Free UK delivery over {money(site.freeShippingThreshold)}
            </span>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-cloud sm:text-5xl lg:text-6xl">
              Vape gear,
              <br />
              <span className="text-violet-soft">chosen properly.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
Devices, disposables, e-liquids, coils and accessories, shipped from our own
              unit in Manchester. If you are not sure what you need, our advisors will talk it through
              with you before you buy.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/shop" size="lg">
                Shop everything
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Button>
              <Button href="/finder" variant="outline" size="lg">
                Help me choose
              </Button>
            </div>

            <ul className="mt-12 grid max-w-lg gap-3 border-t border-line pt-8 sm:grid-cols-3">
              {["Same-day dispatch", "UK delivery", "Advice before you buy"].map((s) => (
                <li key={s} className="text-sm text-muted">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="relative mx-auto max-w-md">
              <div className="animate-float overflow-hidden rounded-4xl border border-line shadow-[0_40px_90px_-45px_rgba(124,58,237,0.35)]">
                <ProductArt hue={hero.hue} icon={hero.icon} className="aspect-4/5 w-full" label={hero.name} />
              </div>
              <Link
                href={`/product/${hero.slug}`}
                className="absolute -bottom-6 left-1/2 w-[86%] -translate-x-1/2 rounded-2xl border border-line bg-surface/95 p-4 backdrop-blur transition-colors hover:border-violet/50"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-dim">In the shop</p>
                    <p className="mt-1 font-display text-sm font-semibold text-cloud">{hero.name}</p>
                    <p className="mt-1.5 text-xs text-dim">{hero.short}</p>
                  </div>
                  <span className="font-display text-lg font-semibold text-cloud">{money(hero.price)}</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- trust */}
      <section className="border-y border-line bg-surface/50">
        <div className="container-x grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((p) => (
            <div key={p.title} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-violet-soft">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {icons[p.icon]}
                </svg>
              </span>
              <div>
                <h2 className="font-display text-sm font-semibold text-cloud">{p.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------- categories */}
      <Section>
        <SectionHeading
          eyebrow="Shop by category"
          title="Six categories, twenty-three shelves"
          lead="Everything is sorted the way people actually shop — by what you need next, not by what a supplier wanted to push this quarter."
          action={
            <Button href="/shop" variant="outline">
              Browse all {products.length} products
            </Button>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <Link
              key={cat.slug}
              href={`/shop/${cat.slug}`}
              className={`group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-violet/40 ${
                i === 0 ? "sm:col-span-2 sm:flex-row" : ""
              }`}
            >
              <ProductArt
                hue={cat.hue}
                icon={cat.icon}
                className={i === 0 ? "aspect-4/3 w-full sm:aspect-auto sm:w-1/2" : "aspect-16/10 w-full"}
              />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-soft">
                  {cat.tagline}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-cloud">{cat.name}</h3>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
                  {i === 0 ? cat.description : cat.subcategories.map((s) => s.name).join(" · ")}
                </p>
                <div className="mt-auto flex items-center justify-between pt-5 text-sm">
                  <span className="text-dim">{categoryProductCount(cat.slug)} products</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-cloud transition-transform group-hover:translate-x-1">
                    Shop
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* ---------------------------------------------------------- featured */}
      <Section className="border-t border-line bg-surface/30">
        <SectionHeading
          eyebrow="Featured"
          title="A place to start"
          lead="A cross-section of the range — a pod system, a disposable, a liquid, a mod and the consumables that go with them."
          action={
            <Button href="/shop" variant="outline">
              Shop everything
            </Button>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Section>

      {/* ------------------------------------------------------------ switch */}
      <Section>
        <div className="grid gap-10 rounded-4xl border border-line bg-violet/[0.06] p-8 lg:grid-cols-2 lg:p-14">
          <div>
            <Eyebrow tone="mint">Switching from cigarettes</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-cloud sm:text-4xl">
              Most people who go back do it in the first fortnight.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
Usually for one of four reasons, and none of them is about willpower. Our
              advisors have these conversations every day, so we wrote down what tends to help.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/blog/first-two-weeks-switching">Read the guide</Button>
              <Button href="/finder" variant="outline">
                Find my setup
              </Button>
            </div>
          </div>
          <ol className="space-y-4">
            {[
              { n: "01", t: "Start higher, not lower", d: "A pack-a-day smoker needs 20mg salt. Starting at 10mg is the single most common mistake we see." },
              { n: "02", t: "Match the draw you know", d: "Cigarettes are mouth-to-lung. A big cloudy device will feel alien for the first month." },
              { n: "03", t: "Prime the coil, every time", d: "Five drops per port, then five minutes standing. This one habit doubles coil life." },
              { n: "04", t: "Do not buy tobacco flavour first", d: "It rarely tastes like a cigarette, and the gap is distracting. Buy three flavours instead." },
            ].map((s) => (
              <li key={s.n} className="flex gap-5 rounded-2xl border border-line bg-surface/80 p-5">
                <span className="font-display text-sm font-semibold text-violet-soft">{s.n}</span>
                <div>
                  <h3 className="font-display text-sm font-semibold text-cloud">{s.t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* -------------------------------------------------------------- deal */}
      <Section className="border-y border-line bg-surface/30">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div className="relative overflow-hidden rounded-4xl border border-line">
            <ProductArt hue={featuredDeal.hue} icon={featuredDeal.icon} className="aspect-square w-full" label={featuredDeal.name} />
            <span className="absolute left-5 top-5 rounded-full bg-rose px-3 py-1.5 text-xs font-bold text-ink">
              Save {money(featuredDeal.compareAt! - featuredDeal.price)}
            </span>
          </div>
          <div>
            <Eyebrow tone="rose">Reduced</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-cloud sm:text-4xl">
              {featuredDeal.name}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">{featuredDeal.description}</p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {featuredDeal.features.slice(0, 4).map((f) => (
                <li key={f} className="flex gap-2.5 text-sm text-muted">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-semibold text-cloud">{money(featuredDeal.price)}</span>
                <span className="text-lg text-dim line-through">{money(featuredDeal.compareAt!)}</span>
              </div>
              <Button href={`/product/${featuredDeal.slug}`} size="lg">
                View the deal
              </Button>
            </div>
            <p className="mt-4 text-sm text-amber">
              {featuredDeal.stock} in stock at this price.
            </p>
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------------------ new in */}
      <Section>
        <SectionHeading
          eyebrow="Just landed"
          title="New in this month"
          action={
            <Button href="/shop?sort=newest" variant="outline">
              All new arrivals
            </Button>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Section>

      {/* ----------------------------------------------------------- support */}
      <Section className="border-t border-line bg-surface/30">
        <SectionHeading
          eyebrow="Before you buy"
          title="Ask us first — that is what we are here for"
          lead="Getting the strength, the draw and the coil right matters more than which brand you pick. Our advisors will go through it with you."
          align="center"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              t: "Phone and email",
              d: "Open 09:00 – 18:00, Monday to Friday. A person answers, and there is no call quota to rush you.",
              href: "/contact",
              cta: "Contact us",
            },
            {
              t: "The guided finder",
              d: "Four questions about how much you smoke, the draw you want and your budget, then a recommendation.",
              href: "/finder",
              cta: "Open the finder",
            },
            {
              t: "Come in and try it",
              d: "Our Manchester shop has working demo units and a flavour bar, so you can decide before you commit.",
              href: "/stores",
              cta: "Visit the shop",
            },
          ].map((c) => (
            <Card key={c.t} className="flex flex-col p-7" hover>
              <h3 className="font-display text-lg font-semibold text-cloud">{c.t}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{c.d}</p>
              <Link
                href={c.href}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-soft hover:underline"
              >
                {c.cta}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* -------------------------------------------------------------- blog */}
      <Section>
        <SectionHeading
          eyebrow="Guides & reviews"
          title="Written by people who use this stuff"
          lead="No affiliate roundups, no sponsored placements. When a product we sell disappoints us, we say so."
          action={
            <Button href="/blog" variant="outline">
              All articles
            </Button>
          }
        />
        <div className="grid gap-5 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-violet/40"
            >
              <ProductArt hue={post.hue} icon="bottle" className="aspect-16/9 w-full" />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-xs text-dim">
                  <Badge>{post.category}</Badge>
                  <span>{post.readMinutes} min read</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-cloud">
                  {post.title}
                </h3>
                <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                  <Avatar initials={post.initials} hue={post.hue} size={32} />
                  <div className="text-xs">
                    <div className="text-cloud">{post.author}</div>
                    <div className="text-dim">{shortDate(post.date)}</div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* --------------------------------------------------------------- faq */}
      <Section className="border-t border-line bg-surface/30">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr]">
          <div>
            <Eyebrow>Common questions</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-cloud sm:text-4xl">
              The six we get asked most
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              There are another thirty in the full FAQ, sorted by topic. If yours is not there, our
              advisors answer chat and phone from 09:00 to 18:00 on weekdays.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/faq" variant="outline">
                Full FAQ
              </Button>
              <Button href="/contact" variant="ghost">
                Contact us
              </Button>
            </div>
          </div>
          <Accordion items={topFaqs} defaultOpen={0} />
        </div>
      </Section>

      {/* ------------------------------------------------------ agency promo */}
      <Section>
        <div className="rounded-4xl border border-line bg-surface p-8 sm:p-14">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <Eyebrow tone="cyan">VapePuffs Commerce Studio</Eyebrow>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-cloud sm:text-4xl">
                Like this store? We can build you one.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
                The site you are on was designed, built and is run in-house. We offer that same
                capability to other brands: storefront builds, replatforming, conversion work and
                retention programmes.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/services" size="lg">
                  Explore our services
                </Button>
                <Button href="/services/contact" variant="outline" size="lg">
                  Get in touch
                </Button>
              </div>
            </div>
            <ul className="grid gap-3">
              {[
                "Storefront design and build",
                "Replatforming and migration",
                "Conversion and analytics",
                "Retention and lifecycle",
              ].map((s) => (
                <li key={s} className="rounded-2xl border border-line bg-ink px-5 py-4 text-sm text-cloud">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------------- newsletter */}
      <Section className="border-t border-line bg-surface/30">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow tone="mint">Stay in the loop</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-cloud">
              Restock alerts, new flavours, and the occasional honest warning.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              One email a fortnight. Mostly what has landed, sometimes what we have stopped stocking and
              why. You must be {site.minimumAge} or over to subscribe.
            </p>
          </div>
          <div className="rounded-3xl border border-line bg-surface p-8">
            <NewsletterForm variant="panel" />
          </div>
        </div>
      </Section>
    </>
  );
}
