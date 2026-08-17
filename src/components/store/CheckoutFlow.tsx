"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore, type Order } from "@/context/StoreProvider";
import { ProductArt } from "@/components/ui/ProductArt";
import { cx, money } from "@/lib/format";
import { site } from "@/lib/site";

const steps = ["Contact", "Delivery", "Age check", "Payment"] as const;

const Field = ({
  label,
  id,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  autoComplete,
  className,
}: {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
  className?: string;
}) => (
  <div className={className}>
    <label htmlFor={id} className="text-xs font-semibold uppercase tracking-[0.16em] text-dim">
      {label}
    </label>
    <input
      id={id}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      autoComplete={autoComplete}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${id}-err` : undefined}
      className={cx(
        "mt-2 w-full rounded-2xl border bg-surface-2 px-4 py-3 text-sm text-cloud placeholder:text-dim focus:outline-none",
        error ? "border-rose" : "border-line focus:border-violet/60",
      )}
    />
    {error ? (
      <p id={`${id}-err`} className="mt-1.5 text-xs text-rose">
        {error}
      </p>
    ) : null}
  </div>
);

export function CheckoutFlow() {
  const { cart, subtotal, shipping, total, hydrated, placeOrder, account } = useStore();
  const [step, setStep] = useState(0);
  const [placed, setPlaced] = useState<Order | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [delivery, setDelivery] = useState<"standard" | "next" | "saturday">("standard");
  const [payment, setPayment] = useState<"card" | "apple" | "google">("card");

  const [form, setForm] = useState({
    email: account?.email ?? "",
    phone: "",
    firstName: account?.name?.split(" ")[0] ?? "",
    lastName: account?.name?.split(" ").slice(1).join(" ") ?? "",
    address1: "",
    address2: "",
    city: "",
    postcode: "",
    dobDay: "",
    dobMonth: "",
    dobYear: "",
    cardName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
  });

  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const deliveryCost = placed
    ? 0
    : delivery === "next"
      ? 4.95
      : delivery === "saturday"
        ? 7.5
        : shipping;
  const payable = subtotal + deliveryCost;

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) e.email = "Enter a valid email address.";
      if (form.phone.replace(/\D/g, "").length < 10) e.phone = "We need a number the courier can call.";
    }
    if (step === 1) {
      if (!form.firstName.trim()) e.firstName = "Required.";
      if (!form.lastName.trim()) e.lastName = "Required.";
      if (!form.address1.trim()) e.address1 = "Required.";
      if (!form.city.trim()) e.city = "Required.";
      if (!/^[A-Za-z]{1,2}\d[A-Za-z\d]?\s?\d[A-Za-z]{2}$/.test(form.postcode.trim()))
        e.postcode = "Enter a valid UK postcode.";
    }
    if (step === 2) {
      const y = Number(form.dobYear);
      const m = Number(form.dobMonth);
      const d = Number(form.dobDay);
      if (!y || !m || !d || m > 12 || d > 31) {
        e.dob = "Enter your full date of birth.";
      } else {
        const age = (Date.now() - Date.UTC(y, m - 1, d)) / (365.25 * 24 * 3600 * 1000);
        if (age < site.minimumAge) e.dob = `You must be ${site.minimumAge} or over to order.`;
        if (age > 120) e.dob = "That date does not look right.";
      }
    }
    if (step === 3 && payment === "card") {
      if (!form.cardName.trim()) e.cardName = "Required.";
      if (form.cardNumber.replace(/\s/g, "").length < 15) e.cardNumber = "Enter a full card number.";
      if (!/^\d{2}\/\d{2}$/.test(form.cardExpiry)) e.cardExpiry = "Use MM/YY.";
      if (form.cardCvc.length < 3) e.cardCvc = "3 or 4 digits.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validate()) return;
    if (step < steps.length - 1) {
      setStep(step + 1);
      return;
    }
    setPlaced(placeOrder(payable));
  };

  if (!hydrated) {
    return <div className="h-96 animate-pulse rounded-3xl border border-line bg-surface" />;
  }

  if (placed) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="rounded-4xl border border-mint/30 bg-mint/[0.06] p-8 text-center sm:p-12">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-mint/20 text-mint">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M4 12.5l5.5 5.5L20 7" />
            </svg>
          </span>
          <h1 className="mt-6 font-display text-2xl font-semibold text-cloud sm:text-3xl">
            Order {placed.id} confirmed
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
            A confirmation is on its way to {form.email}. Your age check passed automatically, so this
            will be picked today and you will get tracking as soon as the label is scanned.
          </p>
          <dl className="mx-auto mt-8 grid max-w-sm gap-3 text-left text-sm">
            <div className="flex justify-between rounded-2xl border border-line bg-surface px-5 py-3">
              <dt className="text-muted">Total paid</dt>
              <dd className="font-semibold text-cloud">{money(placed.total)}</dd>
            </div>
            <div className="flex justify-between rounded-2xl border border-line bg-surface px-5 py-3">
              <dt className="text-muted">Delivery</dt>
              <dd className="text-cloud">
                {delivery === "next" ? "Next day tracked" : delivery === "saturday" ? "Saturday tracked" : "Standard tracked"}
              </dd>
            </div>
            <div className="flex justify-between rounded-2xl border border-line bg-surface px-5 py-3">
              <dt className="text-muted">Signature</dt>
              <dd className="text-cloud">Required, 18+</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/account"
              className="rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3 text-sm font-semibold text-ink"
            >
              View your orders
            </Link>
            <Link href="/shop" className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-cloud">
              Keep shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!cart.length) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-12 text-center">
        <h1 className="font-display text-2xl font-semibold text-cloud">There is nothing to check out</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">
          Your basket is empty. Add something first and we will be right here.
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-block rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3 text-sm font-semibold text-ink"
        >
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
      <div>
        <ol className="mb-10 flex flex-wrap gap-2">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span
                className={cx(
                  "flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold",
                  i < step
                    ? "bg-mint text-ink"
                    : i === step
                      ? "bg-gradient-to-r from-violet to-cyan text-ink"
                      : "border border-line text-dim",
                )}
              >
                {i < step ? "✓" : i + 1}
              </span>
              <span className={cx("text-sm", i === step ? "text-cloud" : "text-dim")}>{s}</span>
              {i < steps.length - 1 ? <span className="mx-1 text-dim">·</span> : null}
            </li>
          ))}
        </ol>

        <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
          {step === 0 ? (
            <>
              <h2 className="font-display text-xl font-semibold text-cloud">How do we reach you?</h2>
              <p className="mt-2 text-sm text-muted">
                We use the email for your receipt and tracking, and the phone number only for the
                courier.
              </p>
              <div className="mt-6 grid gap-5">
                <Field label="Email" id="email" type="email" value={form.email} onChange={set("email")} error={errors.email} placeholder="you@example.com" autoComplete="email" />
                <Field label="Mobile number" id="phone" type="tel" value={form.phone} onChange={set("phone")} error={errors.phone} placeholder="07700 900123" autoComplete="tel" />
              </div>
              {!account ? (
                <p className="mt-6 text-sm text-muted">
                  Already have an account?{" "}
                  <Link href="/login" className="font-semibold text-violet-soft hover:underline">
                    Sign in
                  </Link>{" "}
                  to fill this in automatically.
                </p>
              ) : null}
            </>
          ) : null}

          {step === 1 ? (
            <>
              <h2 className="font-display text-xl font-semibold text-cloud">Where is it going?</h2>
              <p className="mt-2 text-sm text-muted">
                We only ship within the United Kingdom. Someone {site.minimumAge} or over must be at this
                address to sign.
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field label="First name" id="firstName" value={form.firstName} onChange={set("firstName")} error={errors.firstName} autoComplete="given-name" />
                <Field label="Last name" id="lastName" value={form.lastName} onChange={set("lastName")} error={errors.lastName} autoComplete="family-name" />
                <Field label="Address line 1" id="address1" value={form.address1} onChange={set("address1")} error={errors.address1} autoComplete="address-line1" className="sm:col-span-2" />
                <Field label="Address line 2 (optional)" id="address2" value={form.address2} onChange={set("address2")} autoComplete="address-line2" className="sm:col-span-2" />
                <Field label="Town or city" id="city" value={form.city} onChange={set("city")} error={errors.city} autoComplete="address-level2" />
                <Field label="Postcode" id="postcode" value={form.postcode} onChange={set("postcode")} error={errors.postcode} placeholder="SE16 4DG" autoComplete="postal-code" />
              </div>

              <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-dim">
                Delivery speed
              </h3>
              <div className="mt-3 space-y-2.5">
                {[
                  { id: "standard", label: "Standard tracked", detail: "2 – 3 working days", price: shipping },
                  { id: "next", label: "Next working day", detail: "Order before 15:00", price: 4.95 },
                  { id: "saturday", label: "Saturday tracked", detail: "Order before 15:00 Friday", price: 7.5 },
                ].map((o) => (
                  <label
                    key={o.id}
                    className={cx(
                      "flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition-colors",
                      delivery === o.id ? "border-violet bg-violet/[0.08]" : "border-line hover:border-violet/40",
                    )}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      checked={delivery === o.id}
                      onChange={() => setDelivery(o.id as typeof delivery)}
                      className="accent-violet"
                    />
                    <span className="flex-1">
                      <span className="block text-sm text-cloud">{o.label}</span>
                      <span className="block text-xs text-dim">{o.detail}</span>
                    </span>
                    <span className="text-sm text-cloud">{o.price === 0 ? "Free" : money(o.price)}</span>
                  </label>
                ))}
              </div>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <h2 className="font-display text-xl font-semibold text-cloud">Age verification</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                We are legally required to confirm you are {site.minimumAge} or over. Your date of birth
                is checked against electoral roll and credit reference data — this is not a credit
                check and does not affect your credit score.
              </p>
              <fieldset className="mt-6">
                <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-dim">
                  Date of birth
                </legend>
                <div className="mt-3 grid max-w-sm grid-cols-3 gap-3">
                  <input
                    aria-label="Day"
                    placeholder="DD"
                    inputMode="numeric"
                    maxLength={2}
                    value={form.dobDay}
                    onChange={(e) => set("dobDay")(e.target.value.replace(/\D/g, ""))}
                    className="rounded-2xl border border-line bg-surface-2 px-4 py-3 text-center text-sm text-cloud placeholder:text-dim focus:border-violet/60 focus:outline-none"
                  />
                  <input
                    aria-label="Month"
                    placeholder="MM"
                    inputMode="numeric"
                    maxLength={2}
                    value={form.dobMonth}
                    onChange={(e) => set("dobMonth")(e.target.value.replace(/\D/g, ""))}
                    className="rounded-2xl border border-line bg-surface-2 px-4 py-3 text-center text-sm text-cloud placeholder:text-dim focus:border-violet/60 focus:outline-none"
                  />
                  <input
                    aria-label="Year"
                    placeholder="YYYY"
                    inputMode="numeric"
                    maxLength={4}
                    value={form.dobYear}
                    onChange={(e) => set("dobYear")(e.target.value.replace(/\D/g, ""))}
                    className="rounded-2xl border border-line bg-surface-2 px-4 py-3 text-center text-sm text-cloud placeholder:text-dim focus:border-violet/60 focus:outline-none"
                  />
                </div>
                {errors.dob ? <p className="mt-2 text-xs text-rose">{errors.dob}</p> : null}
              </fieldset>
              <div className="mt-6 rounded-2xl border border-line bg-surface-2 p-5 text-xs leading-relaxed text-muted">
                <strong className="text-cloud">What we keep.</strong> A pass or fail result, the date of
                the check and the last four characters of any document reference. Not the image, not
                your full date of birth.{" "}
                <Link href="/age-verification" className="text-violet-soft hover:underline">
                  Read the full policy
                </Link>
                .
              </div>
            </>
          ) : null}

          {step === 3 ? (
            <>
              <h2 className="font-display text-xl font-semibold text-cloud">Payment</h2>
              <p className="mt-2 text-sm text-muted">
                This is a demonstration store — no card is charged and nothing is sent anywhere.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  { id: "card", label: "Card" },
                  { id: "apple", label: "Apple Pay" },
                  { id: "google", label: "Google Pay" },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPayment(m.id as typeof payment)}
                    className={cx(
                      "rounded-full border px-5 py-2.5 text-sm transition-colors",
                      payment === m.id
                        ? "border-violet bg-violet/15 text-cloud"
                        : "border-line text-muted hover:text-cloud",
                    )}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {payment === "card" ? (
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Field label="Name on card" id="cardName" value={form.cardName} onChange={set("cardName")} error={errors.cardName} autoComplete="cc-name" className="sm:col-span-2" />
                  <Field label="Card number" id="cardNumber" value={form.cardNumber} onChange={set("cardNumber")} error={errors.cardNumber} placeholder="4242 4242 4242 4242" autoComplete="cc-number" className="sm:col-span-2" />
                  <Field label="Expiry" id="cardExpiry" value={form.cardExpiry} onChange={set("cardExpiry")} error={errors.cardExpiry} placeholder="MM/YY" autoComplete="cc-exp" />
                  <Field label="Security code" id="cardCvc" value={form.cardCvc} onChange={set("cardCvc")} error={errors.cardCvc} placeholder="123" autoComplete="cc-csc" />
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-line bg-surface-2 p-8 text-center text-sm text-muted">
                  You would be prompted to confirm in {payment === "apple" ? "Apple Pay" : "Google Pay"}.
                  Press &ldquo;Place order&rdquo; to simulate a successful payment.
                </div>
              )}
            </>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-3">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-cloud hover:bg-white/5"
              >
                Back
              </button>
            ) : (
              <Link
                href="/cart"
                className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-cloud hover:bg-white/5"
              >
                Back to basket
              </Link>
            )}
            <button
              type="button"
              onClick={next}
              className="flex-1 rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 sm:flex-none sm:px-10"
            >
              {step === steps.length - 1 ? `Place order — ${money(payable)}` : "Continue"}
            </button>
          </div>
        </div>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-3xl border border-line bg-surface p-6">
          <h2 className="font-display text-lg font-semibold text-cloud">
            {cart.length} {cart.length === 1 ? "item" : "items"}
          </h2>
          <ul className="mt-5 space-y-4">
            {cart.map((line) => (
              <li key={line.key} className="flex gap-4">
                <ProductArt hue={line.hue} icon={line.icon} className="h-16 w-16 shrink-0 rounded-xl" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-cloud">{line.name}</p>
                  <p className="mt-0.5 text-xs text-dim">
                    Qty {line.qty}
                    {Object.values(line.options).length ? ` · ${Object.values(line.options).join(", ")}` : ""}
                  </p>
                </div>
                <span className="text-sm text-cloud">{money(line.price * line.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd className="text-cloud">{money(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Delivery</dt>
              <dd className="text-cloud">{deliveryCost === 0 ? "Free" : money(deliveryCost)}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 font-display text-lg font-semibold text-cloud">
              <dt>Total</dt>
              <dd>{money(payable)}</dd>
            </div>
          </dl>
        </div>
      </aside>
    </div>
  );
}
