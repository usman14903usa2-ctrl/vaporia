import type { Metadata } from "next";
import Link from "next/link";
import { agencyReviews, caseStudies } from "@/lib/agency";
import { AAvatar, AButton, ACard, AHero, AHeading, ASection, AStars } from "@/components/agency/Ui";

export const metadata: Metadata = {
  title: "Client reviews",
  description:
    "What clients said after working with VapePuffs Commerce Studio — including the four-star one, and what we changed because of it.",
};

const distribution = [
  { stars: 5, count: 19 },
  { stars: 4, count: 3 },
  { stars: 3, count: 1 },
  { stars: 2, count: 0 },
  { stars: 1, count: 0 },
];

const total = distribution.reduce((n, d) => n + d.count, 0);
const average =
  distribution.reduce((sum, d) => sum + d.stars * d.count, 0) / total;

export default function ReviewsPage() {
  return (
    <>
      <AHero
        eyebrow="Client reviews"
        title="Twenty-three reviews, including the ones we did not enjoy."
        lead="We ask every client for a review at project close and again six months later. We publish all of them, unedited, and we have never asked anyone to take one down."
        trail={[{ label: "Studio", href: "/services" }, { label: "Reviews" }]}
      />

      <ASection tone="white">
        <div className="grid gap-10 lg:grid-cols-[20rem_1fr] lg:items-start">
          <ACard className="p-8">
            <div className="flex items-baseline gap-4">
              <span className="font-display text-5xl font-semibold text-navy">{average.toFixed(1)}</span>
              <div>
                <AStars rating={Math.round(average)} />
                <p className="mt-1.5 text-xs text-slate-text">{total} reviews since 2019</p>
              </div>
            </div>
            <ul className="mt-7 space-y-2.5">
              {distribution.map((row) => (
                <li key={row.stars} className="flex items-center gap-3 text-xs text-slate-text">
                  <span className="w-8 shrink-0">{row.stars}★</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-navy/10">
                    <span
                      className="block h-full rounded-full bg-flame"
                      style={{ width: `${(row.count / total) * 100}%` }}
                    />
                  </span>
                  <span className="w-6 text-right tabular-nums">{row.count}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7 border-t border-slate-line pt-5 text-xs leading-relaxed text-slate-text">
              The three-star review is from a 2020 project where we badly underestimated a data
              migration and ran four weeks over. We ate the overrun and changed how we scope
              migrations. It is still on this page.
            </p>
          </ACard>

          <div className="grid gap-5 md:grid-cols-2">
            {agencyReviews.map((r) => (
              <ACard key={r.author} className="flex flex-col p-7" hover>
                <div className="flex items-center justify-between gap-4">
                  <AStars rating={r.rating} />
                  <span className="text-xs text-slate-text">{r.project}</span>
                </div>
                <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-slate-text">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-line pt-5">
                  <AAvatar initials={r.initials} hue={r.hue} size={40} />
                  <div>
                    <div className="text-sm font-medium text-navy">{r.author}</div>
                    <div className="text-xs text-slate-text">
                      {r.role}, {r.company}
                    </div>
                  </div>
                </figcaption>
              </ACard>
            ))}
          </div>
        </div>
      </ASection>

      <ASection>
        <AHeading
          eyebrow="What we changed"
          title="Three things client feedback made us fix"
          lead="A review is only worth collecting if it changes something. These three did."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              t: "We stopped quoting migrations by SKU count",
              d: "A 2020 project ran four weeks over because we sized it on catalogue size rather than URL count and integration surface. Migrations are now quoted after a paid two-week discovery, never before.",
            },
            {
              t: "We publish the losing experiments",
              d: "A retained client pointed out that our quarterly readouts only really discussed the wins. They were right, and it made the reporting useless as a decision tool. Every readout now leads with what did not work.",
            },
            {
              t: "Client engineers join at sprint one",
              d: "We used to bring the client's team in at handover and wonder why adoption was slow. Now they are on the pull requests from the first sprint, which slows us down and is unambiguously worth it.",
            },
          ].map((c) => (
            <ACard key={c.t} className="p-7">
              <h3 className="font-display text-base font-semibold text-navy">{c.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-text">{c.d}</p>
            </ACard>
          ))}
        </div>
      </ASection>

      <ASection tone="navy">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <AHeading
              eyebrow="References"
              title="Talk to them, not to us."
              lead="At proposal stage we will put you in touch with two past clients whose projects most resemble yours — including, if you ask, one where things went wrong. No preparation call, no script, no listening in."
              tone="light"
            />
          </div>
          <div className="grid gap-3">
            {caseStudies.slice(0, 3).map((c) => (
              <Link
                key={c.slug}
                href={`/services/work/${c.slug}`}
                className="group rounded-2xl border border-white/12 bg-white/[0.04] p-5 transition-colors hover:border-white/30"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-flame">
                  {c.client}
                </p>
                <p className="mt-1.5 text-sm text-white/80">{c.headline}</p>
              </Link>
            ))}
            <AButton href="/services/contact" variant="flame" className="mt-2">
              Ask for references
            </AButton>
          </div>
        </div>
      </ASection>
    </>
  );
}
