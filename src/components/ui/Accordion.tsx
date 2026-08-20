"use client";

import { useState } from "react";
import { cx } from "@/lib/format";

export function Accordion({
  items,
  defaultOpen = -1,
  theme = "dark",
}: {
  items: { q: string; a: string }[];
  defaultOpen?: number;
  theme?: "dark" | "light";
}) {
  const [open, setOpen] = useState(defaultOpen);
  const light = theme === "light";

  return (
    <div className={cx("divide-y rounded-3xl border", light ? "divide-slate-line border-slate-line bg-paper-2" : "divide-line border-line bg-surface")}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className={cx(
                  "flex w-full items-start gap-4 px-6 py-5 text-left transition-colors sm:px-8",
                  light ? "hover:bg-paper" : "hover:bg-black/[0.03]",
                )}
              >
                <span
                  className={cx(
                    "flex-1 font-medium",
                    light ? "text-navy" : "text-cloud",
                    isOpen && !light && "text-violet-soft",
                  )}
                >
                  {item.q}
                </span>
                <span
                  className={cx(
                    "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-sm transition-transform duration-300",
                    light ? "border-slate-line text-slate-text" : "border-line text-muted",
                    isOpen && "rotate-45",
                  )}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
            </h3>
            <div
              className={cx(
                "grid transition-all duration-300 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p
                  className={cx(
                    "px-6 pb-6 text-sm leading-relaxed sm:px-8",
                    light ? "text-slate-text" : "text-muted",
                  )}
                >
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
