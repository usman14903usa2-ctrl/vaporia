"use client";

import { useState } from "react";
import { useStore } from "@/context/StoreProvider";
import { site } from "@/lib/site";
import { Logo } from "@/components/store/Logo";

export function AgeGate() {
  const { ageConfirmed, confirmAge, hydrated } = useStore();
  const [refused, setRefused] = useState(false);

  if (!hydrated || ageConfirmed) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-ink/95 p-5 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-line bg-surface p-8 sm:p-10">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <Logo />
          {refused ? (
            <>
              <h1 id="age-gate-title" className="mt-8 font-display text-2xl font-semibold text-cloud">
                Sorry — we cannot let you in.
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                It is against the law for us to sell nicotine-containing products to anyone under{" "}
                {site.minimumAge} in the United Kingdom, and we apply that to the whole site rather than
                just the checkout.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                If you are trying to stop smoking and you are under {site.minimumAge}, your GP or a local
                stop-smoking service can help, free of charge.
              </p>
              <button
                type="button"
                onClick={() => setRefused(false)}
                className="mt-8 text-sm font-semibold text-violet-soft underline underline-offset-4"
              >
                Go back
              </button>
            </>
          ) : (
            <>
              <h1 id="age-gate-title" className="mt-8 font-display text-2xl font-semibold text-cloud sm:text-3xl">
                Are you {site.minimumAge} or over?
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                This site sells nicotine-containing products, which are restricted to adults aged{" "}
                {site.minimumAge} and over. Nicotine is an addictive substance. We run a further
                electronic age check at checkout — this first step is just to get you into the shop.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={confirmAge}
                  className="flex-1 rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
                >
                  Yes, I am {site.minimumAge} or over
                </button>
                <button
                  type="button"
                  onClick={() => setRefused(true)}
                  className="flex-1 rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-cloud transition-colors hover:bg-white/5"
                >
                  No, I am under {site.minimumAge}
                </button>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-dim">
                By continuing you confirm you are of legal age to purchase nicotine products in your
                country of residence, and you accept our terms of sale and privacy policy.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
