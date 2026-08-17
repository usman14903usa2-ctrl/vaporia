"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreProvider";
import { products } from "@/lib/products";
import { ProductArt } from "@/components/ui/ProductArt";
import { Avatar, Badge } from "@/components/ui/Primitives";
import { cx, money, shortDate } from "@/lib/format";
import { site } from "@/lib/site";

const tabs = ["Orders", "Saved items", "Subscriptions", "Details", "Privacy"] as const;
type Tab = (typeof tabs)[number];

export function AccountView() {
  const router = useRouter();
  const { account, orders, wishlist, signOut, hydrated, notify } = useStore();
  const [tab, setTab] = useState<Tab>("Orders");

  if (!hydrated) {
    return <div className="h-96 animate-pulse rounded-3xl border border-line bg-surface" />;
  }

  if (!account) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-12 text-center">
        <h1 className="font-display text-2xl font-semibold text-cloud">You are not signed in</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Sign in to see your orders, manage subscriptions and keep saved items across devices.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/login"
            className="rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3 text-sm font-semibold text-ink"
          >
            Sign in
          </Link>
          <Link href="/signup" className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-cloud">
            Create an account
          </Link>
        </div>
      </div>
    );
  }

  const saved = products.filter((p) => wishlist.includes(p.slug));

  return (
    <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
      <aside>
        <div className="rounded-3xl border border-line bg-surface p-6">
          <div className="flex items-center gap-4">
            <Avatar initials={account.name.slice(0, 2).toUpperCase()} hue={268} size={48} />
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold text-cloud">{account.name}</p>
              <p className="truncate text-xs text-dim">{account.email}</p>
            </div>
          </div>
          <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Reward points</dt>
              <dd className="text-cloud">{account.points}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Worth</dt>
              <dd className="text-mint">{money(account.points / 20)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Age check</dt>
              <dd className={account.ageVerified ? "text-mint" : "text-amber"}>
                {account.ageVerified ? "Passed" : "At next order"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Member since</dt>
              <dd className="text-cloud">{shortDate(account.createdAt)}</dd>
            </div>
          </dl>
        </div>

        <nav className="mt-5 space-y-1" aria-label="Account sections">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cx(
                "w-full rounded-2xl px-4 py-2.5 text-left text-sm transition-colors",
                tab === t ? "bg-violet/15 text-cloud" : "text-muted hover:bg-white/5 hover:text-cloud",
              )}
            >
              {t}
              {t === "Saved items" && saved.length ? (
                <span className="ml-2 text-xs text-dim">{saved.length}</span>
              ) : null}
              {t === "Orders" && orders.length ? (
                <span className="ml-2 text-xs text-dim">{orders.length}</span>
              ) : null}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              signOut();
              notify("Signed out");
              router.push("/");
            }}
            className="w-full rounded-2xl px-4 py-2.5 text-left text-sm text-rose transition-colors hover:bg-rose/10"
          >
            Sign out
          </button>
        </nav>
      </aside>

      <div>
        {tab === "Orders" ? (
          orders.length ? (
            <ul className="space-y-4">
              {orders.map((order) => (
                <li key={order.id} className="rounded-3xl border border-line bg-surface p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-display text-sm font-semibold text-cloud">{order.id}</p>
                      <p className="mt-0.5 text-xs text-dim">Placed {shortDate(order.placedAt)}</p>
                    </div>
                    <Badge>{order.status}</Badge>
                    <span className="font-display text-sm font-semibold text-cloud">
                      {money(order.total)}
                    </span>
                  </div>
                  <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
                    {order.lines.map((l, i) => (
                      <li key={`${l.name}-${i}`} className="flex justify-between gap-4 text-muted">
                        <span>
                          {l.qty} × {l.name}
                        </span>
                        <span className="text-cloud">{money(l.price * l.qty)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href="/track-order"
                      className="rounded-full border border-line px-4 py-2 text-xs font-semibold text-cloud hover:border-violet/60"
                    >
                      Track this order
                    </Link>
                    <Link
                      href="/contact"
                      className="rounded-full border border-line px-4 py-2 text-xs font-semibold text-cloud hover:border-violet/60"
                    >
                      Report a problem
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyPanel
              title="No orders yet"
              body="Once you place an order it will appear here with tracking and a one-tap reorder."
              cta={{ label: "Browse the shop", href: "/shop" }}
            />
          )
        ) : null}

        {tab === "Saved items" ? (
          saved.length ? (
            <ul className="grid gap-4 sm:grid-cols-2">
              {saved.map((p) => (
                <li key={p.id} className="flex gap-4 rounded-3xl border border-line bg-surface p-4">
                  <ProductArt hue={p.hue} icon={p.icon} className="h-20 w-20 shrink-0 rounded-2xl" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-dim">{p.brand}</p>
                    <Link href={`/product/${p.slug}`} className="mt-1 block text-sm font-medium text-cloud hover:text-violet-soft">
                      {p.name}
                    </Link>
                    <p className="mt-2 text-sm text-cloud">{money(p.price)}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyPanel
              title="Nothing saved"
              body="Tap the heart on any product to keep it here for later."
              cta={{ label: "Browse the shop", href: "/shop" }}
            />
          )
        ) : null}

        {tab === "Subscriptions" ? (
          <EmptyPanel
            title="No active subscriptions"
            body="Any coil, pod or liquid can be put on a four, six or eight-week cycle at 10% off from its product page. Skip, pause or cancel any time with no notice period."
            cta={{ label: "Shop consumables", href: "/shop/coils-and-pods" }}
          />
        ) : null}

        {tab === "Details" ? (
          <div className="rounded-3xl border border-line bg-surface p-8">
            <h2 className="font-display text-lg font-semibold text-cloud">Your details</h2>
            <dl className="mt-6 divide-y divide-line">
              {[
                ["Name", account.name],
                ["Email", account.email],
                ["Phone", "Not added"],
                ["Delivery address", "Not added"],
                ["Marketing emails", "Subscribed"],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <dt className="text-sm text-muted">{k}</dt>
                  <dd className="flex items-center gap-4 text-sm text-cloud">
                    {v}
                    <button type="button" onClick={() => notify("Editing is disabled in this demo")} className="text-xs text-violet-soft hover:underline">
                      Edit
                    </button>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}

        {tab === "Privacy" ? (
          <div className="rounded-3xl border border-line bg-surface p-8">
            <h2 className="font-display text-lg font-semibold text-cloud">Privacy and data</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              We keep order records for six years because HMRC requires it. Everything else —
              addresses, marketing preferences, browsing history, saved cards — is removed when you
              delete your account, within seven days of the request.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              From your age check we retain a pass or fail result, the date, and the last four
              characters of any document reference. Never the image.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => notify("A copy of your data would be emailed to you")}
                className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-cloud hover:border-violet/60"
              >
                Download my data
              </button>
              <button
                type="button"
                onClick={() => notify("Account deletion is disabled in this demo")}
                className="rounded-full border border-rose/40 px-5 py-2.5 text-sm font-semibold text-rose hover:bg-rose/10"
              >
                Delete my account
              </button>
            </div>
            <p className="mt-6 border-t border-line pt-5 text-xs text-dim">
              Questions about your data? Email {site.supportEmail} or read the{" "}
              <Link href="/privacy" className="text-violet-soft hover:underline">
                privacy policy
              </Link>
              .
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function EmptyPanel({
  title,
  body,
  cta,
}: {
  title: string;
  body: string;
  cta: { label: string; href: string };
}) {
  return (
    <div className="rounded-3xl border border-line bg-surface p-12 text-center">
      <h2 className="font-display text-lg font-semibold text-cloud">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">{body}</p>
      <Link
        href={cta.href}
        className="mt-7 inline-block rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3 text-sm font-semibold text-ink"
      >
        {cta.label}
      </Link>
    </div>
  );
}
