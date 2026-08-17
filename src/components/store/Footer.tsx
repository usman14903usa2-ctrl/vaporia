import Link from "next/link";
import { footerColumns, site } from "@/lib/site";
import { Logo } from "@/components/store/Logo";
import { NewsletterForm } from "@/components/store/NewsletterForm";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2.6fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{site.description}</p>
            <NewsletterForm />
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              {site.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  rel="noreferrer noopener"
                  target="_blank"
                  className="transition-colors hover:text-cloud"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-dim">{col.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-muted transition-colors hover:text-cloud">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-6 rounded-3xl border border-line bg-surface-2 p-6 sm:grid-cols-3">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-dim">Visit us</h2>
            <address className="mt-3 text-sm not-italic leading-relaxed text-muted">
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.city} {site.address.postcode}
              <br />
              {site.address.country}
            </address>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-dim">Talk to us</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-muted">
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-cloud">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.supportEmail}`} className="hover:text-cloud">
                  {site.supportEmail}
                </a>
              </li>
              <li className="pt-2 text-dim">Live chat 09:00 – 18:00, Mon – Fri</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-dim">Opening hours</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-muted">
              {site.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span>{h.day}</span>
                  <span className="text-dim">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-amber/25 bg-amber/[0.06] p-5 text-sm leading-relaxed text-amber/90">
          <strong className="font-semibold">Age restricted &amp; nicotine warning.</strong> This website
          sells products intended for adults aged {site.minimumAge} and over. Nicotine is an addictive
          substance. These products are not smoking-cessation medicines and are not suitable for
          non-smokers, people under {site.minimumAge}, or anyone who is pregnant or breastfeeding. Keep
          all nicotine-containing products out of the reach of children and animals.
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 text-sm text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Registered in England &amp; Wales, no.
            11482093. VAT GB 341 0928 55.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-cloud">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-cloud">
              Terms
            </Link>
            <Link href="/accessibility" className="hover:text-cloud">
              Accessibility
            </Link>
            <Link href="/age-verification" className="hover:text-cloud">
              Age policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
