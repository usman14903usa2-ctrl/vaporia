import { Avatar, Stars } from "@/components/ui/Primitives";
import { storeTestimonials } from "@/lib/reviews";

const perks = [
  {
    title: "One point per pound",
    body: "A hundred points is five pounds off. Points post on delivery rather than on order, so returns do not create a mess.",
  },
  {
    title: "Subscriptions at 10% off",
    body: "Put coils, pods or liquid on a four, six or eight-week cycle. Skip, pause or cancel from your account with no notice period.",
  },
  {
    title: "Age check kept on file",
    body: "Pass it once and future orders go straight through. We keep the result and the date, never the document.",
  },
  {
    title: "Order history and reorder",
    body: "Every order you have placed, with a one-tap reorder — useful when you cannot remember which resistance you bought.",
  },
];

export function AuthAside() {
  const t = storeTestimonials[0];
  return (
    <div className="hidden lg:block">
      <h2 className="font-display text-2xl font-semibold tracking-tight text-cloud">
        What an account gets you
      </h2>
      <ul className="mt-8 space-y-5">
        {perks.map((p) => (
          <li key={p.title} className="flex gap-4">
            <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint/15 text-mint">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                <path d="M4 12.5l5.5 5.5L20 7" />
              </svg>
            </span>
            <div>
              <h3 className="font-display text-sm font-semibold text-cloud">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.body}</p>
            </div>
          </li>
        ))}
      </ul>

      <figure className="mt-10 rounded-3xl border border-line bg-surface p-6">
        <Stars rating={5} />
        <blockquote className="mt-4 text-sm leading-relaxed text-muted">“{t.quote}”</blockquote>
        <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-5">
          <Avatar initials={t.initials} hue={268} size={38} />
          <div>
            <div className="text-sm text-cloud">{t.author}</div>
            <div className="text-xs text-dim">{t.role}</div>
          </div>
        </figcaption>
      </figure>
    </div>
  );
}
