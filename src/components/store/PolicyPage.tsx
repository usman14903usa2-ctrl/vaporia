import Link from "next/link";
import type { Policy } from "@/lib/policies";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatDate } from "@/lib/format";
import { site } from "@/lib/site";

export function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <>
      <PageHeader
        eyebrow={policy.eyebrow}
        title={policy.title}
        lead={policy.lead}
        hue={policy.hue}
        trail={[{ label: "Home", href: "/" }, { label: policy.title }]}
      >
        <p className="mt-6 text-sm text-dim">Last updated {formatDate(policy.updated)}</p>
      </PageHeader>

      <div className="container-x grid gap-12 py-14 lg:grid-cols-[16rem_1fr]">
        <nav className="lg:sticky lg:top-24 lg:self-start" aria-label="On this page">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-dim">On this page</h2>
          <ol className="mt-4 space-y-2.5">
            {policy.sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="flex gap-3 text-sm text-muted transition-colors hover:text-cloud"
                >
                  <span className="font-mono text-xs text-dim">{String(i + 1).padStart(2, "0")}</span>
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
          <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
            <p className="text-sm text-muted">
              Something here unclear? Ask us — we would rather rewrite it than have you guess.
            </p>
            <Link href="/contact" className="mt-3 inline-block text-sm font-semibold text-violet-soft hover:underline">
              Contact us
            </Link>
          </div>
        </nav>

        <div className="max-w-3xl">
          {policy.sections.map((section, i) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 border-b border-line py-8 first:pt-0 last:border-0">
              <h2 className="flex items-baseline gap-3 font-display text-xl font-semibold tracking-tight text-cloud">
                <span className="font-mono text-sm text-violet-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {section.heading}
              </h2>

              {section.paragraphs?.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4 text-sm leading-relaxed text-muted">
                  {p}
                </p>
              ))}

              {section.list ? (
                <ul className="mt-5 space-y-3">
                  {section.list.map((item) => (
                    <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}

              {section.table ? (
                <div className="mt-6 overflow-x-auto">
                  <table className="w-full min-w-[32rem] border-collapse overflow-hidden rounded-2xl border border-line text-sm">
                    <thead>
                      <tr className="bg-surface-2">
                        {section.table.head.map((h) => (
                          <th key={h} scope="col" className="px-5 py-3 text-left font-medium text-cloud">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, ri) => (
                        <tr key={row.join("|")} className={ri % 2 ? "bg-surface" : "bg-surface/40"}>
                          {row.map((cell, ci) => (
                            <td key={`${cell}-${ci}`} className="border-t border-line px-5 py-3 text-muted">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </section>
          ))}

          <div className="mt-10 rounded-3xl border border-line bg-surface p-6 text-sm leading-relaxed text-muted">
            <p>
              Questions about this policy? Email{" "}
              <a href={`mailto:${site.supportEmail}`} className="text-violet-soft hover:underline">
                {site.supportEmail}
              </a>{" "}
              or call{" "}
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-violet-soft hover:underline">
                {site.phone}
              </a>
              .
            </p>
            <p className="mt-3">
              {site.legalName}, {site.address.line1}, {site.address.line2}, {site.address.city}{" "}
              {site.address.postcode}. Registered in England &amp; Wales, no. 11482093.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
