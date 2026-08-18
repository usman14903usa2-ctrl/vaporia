"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreProvider";
import { cx, shortDate } from "@/lib/format";

const stages = ["Received", "Picked", "Packed", "With courier", "Out for delivery", "Delivered"];

export function TrackOrderForm() {
  const { orders } = useStore();
  const [ref, setRef] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<{ id: string; stage: number; placedAt: string } | null>(null);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^VP-\d{6}$/i.test(ref.trim())) {
      setError("Order numbers look like VP-123456. Check your confirmation email.");
      setResult(null);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError("Enter the email address the order was placed with.");
      setResult(null);
      return;
    }
    setError("");
    const known = orders.find((o) => o.id.toLowerCase() === ref.trim().toLowerCase());
    // Deterministic stage from the reference digits, so the demo is stable per number.
    const digits = Number(ref.replace(/\D/g, "").slice(-2));
    setResult({
      id: ref.trim().toUpperCase(),
      stage: known ? 1 : digits % stages.length,
      placedAt: known?.placedAt ?? new Date().toISOString().slice(0, 10),
    });
  };

  const inputCls = "mt-2 w-full rounded-2xl border border-line bg-surface-2 px-4 py-3 text-sm text-cloud placeholder:text-dim focus:border-violet/60 focus:outline-none";
  const labelCls = "text-xs font-semibold uppercase tracking-[0.16em] text-dim";

  return (
    <>
      <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-surface p-8">
        <div className="space-y-5">
          <div>
            <label htmlFor="t-ref" className={labelCls}>
              Order number
            </label>
            <input
              id="t-ref"
              value={ref}
              onChange={(e) => setRef(e.target.value)}
              placeholder="VP-123456"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="t-email" className={labelCls}>
              Email on the order
            </label>
            <input
              id="t-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputCls}
            />
          </div>
        </div>
        {error ? <p className="mt-4 text-sm text-rose">{error}</p> : null}
        <button
          type="submit"
          className="mt-7 w-full rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
        >
          Track order
        </button>
        <p className="mt-5 text-xs leading-relaxed text-dim">
          Signed in?{" "}
          <Link href="/account" className="text-violet-soft hover:underline">
            Your order history
          </Link>{" "}
          shows all of this without typing anything.
        </p>
      </form>

      {result ? (
        <div className="mt-6 rounded-3xl border border-line bg-surface p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-lg font-semibold text-cloud">{result.id}</h2>
            <span className="text-xs text-dim">Placed {shortDate(result.placedAt)}</span>
          </div>
          <ol className="mt-7 space-y-0">
            {stages.map((s, i) => {
              const done = i <= result.stage;
              const current = i === result.stage;
              return (
                <li key={s} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span
                      className={cx(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[10px]",
                        current
                          ? "border-violet bg-violet text-ink"
                          : done
                            ? "border-mint bg-mint/20 text-mint"
                            : "border-line text-dim",
                      )}
                    >
                      {done && !current ? "✓" : i + 1}
                    </span>
                    {i < stages.length - 1 ? (
                      <span className={cx("h-10 w-px", i < result.stage ? "bg-mint/40" : "bg-line")} />
                    ) : null}
                  </div>
                  <div className="pb-6">
                    <p className={cx("text-sm font-medium", current ? "text-cloud" : done ? "text-muted" : "text-dim")}>
                      {s}
                    </p>
                    {current ? (
                      <p className="mt-1 text-xs text-violet-soft">Current stage</p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="border-t border-line pt-5 text-xs leading-relaxed text-dim">
            This is a demonstration store, so the stage shown is derived from the order number rather
            than from a live courier feed.
          </p>
        </div>
      ) : null}
    </>
  );
}
