"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreProvider";
import { cx } from "@/lib/format";
import { site } from "@/lib/site";

const inputCls = (bad?: boolean) =>
  cx(
    "mt-2 w-full rounded-2xl border bg-surface-2 px-4 py-3 text-sm text-cloud placeholder:text-dim focus:outline-none",
    bad ? "border-rose" : "border-line focus:border-violet/60",
  );

const labelCls = "text-xs font-semibold uppercase tracking-[0.16em] text-dim";

function strengthOf(pw: string) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return Math.min(4, score);
}

export function LoginForm() {
  const router = useRouter();
  const { signIn, notify } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = "Enter a valid email address.";
    if (password.length < 8) next.password = "Passwords are at least 8 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;

    signIn({
      name: email.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
      createdAt: new Date().toISOString().slice(0, 10),
      points: 240,
      ageVerified: true,
    });
    notify("Signed in");
    router.push("/account");
  };

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-surface p-8">
      <h1 className="font-display text-2xl font-semibold text-cloud">Sign in</h1>
      <p className="mt-2 text-sm text-muted">
        Your basket, saved items and order history follow you across devices.
      </p>

      <div className="mt-7 space-y-5">
        <div>
          <label htmlFor="login-email" className={labelCls}>
            Email
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputCls(Boolean(errors.email))}
          />
          {errors.email ? <p className="mt-1.5 text-xs text-rose">{errors.email}</p> : null}
        </div>
        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor="login-password" className={labelCls}>
              Password
            </label>
            <Link href="/contact" className="text-xs text-violet-soft hover:underline">
              Forgotten it?
            </Link>
          </div>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputCls(Boolean(errors.password))}
          />
          {errors.password ? <p className="mt-1.5 text-xs text-rose">{errors.password}</p> : null}
        </div>
        <label className="flex cursor-pointer items-center gap-3 text-sm text-muted">
          <input
            type="checkbox"
            checked={remember}
            onChange={() => setRemember((v) => !v)}
            className="h-4 w-4 appearance-none rounded border border-line bg-surface-2 checked:border-violet checked:bg-violet"
          />
          Keep me signed in on this device
        </label>
      </div>

      <button
        type="submit"
        className="mt-7 w-full rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
      >
        Sign in
      </button>

      <p className="mt-6 text-center text-sm text-muted">
        No account yet?{" "}
        <Link href="/signup" className="font-semibold text-violet-soft hover:underline">
          Create one
        </Link>
      </p>

      <p className="mt-6 border-t border-line pt-5 text-xs leading-relaxed text-dim">
        This is a demonstration store. Any valid-looking email and an eight-character password will
        sign you in, and nothing is transmitted anywhere.
      </p>
    </form>
  );
}

export function SignupForm() {
  const router = useRouter();
  const { signIn, notify } = useStore();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [over18, setOver18] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const strength = strengthOf(form.password);
  const strengthLabels = ["Too short", "Weak", "Fair", "Good", "Strong"];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Tell us what to call you.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.password.length < 8) next.password = "Use at least 8 characters.";
    if (form.confirm !== form.password) next.confirm = "The two passwords do not match.";
    if (!over18) next.over18 = `You must confirm you are ${site.minimumAge} or over.`;
    setErrors(next);
    if (Object.keys(next).length) return;

    signIn({
      name: form.name.trim(),
      email: form.email,
      createdAt: new Date().toISOString().slice(0, 10),
      points: 0,
      ageVerified: false,
    });
    notify("Account created — welcome to VapePuffs");
    router.push("/account");
  };

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-surface p-8">
      <h1 className="font-display text-2xl font-semibold text-cloud">Create an account</h1>
      <p className="mt-2 text-sm text-muted">
        Faster checkout, order tracking, saved items and one point per pound spent.
      </p>

      <div className="mt-7 space-y-5">
        <div>
          <label htmlFor="su-name" className={labelCls}>
            Full name
          </label>
          <input id="su-name" autoComplete="name" value={form.name} onChange={set("name")} className={inputCls(Boolean(errors.name))} />
          {errors.name ? <p className="mt-1.5 text-xs text-rose">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="su-email" className={labelCls}>
            Email
          </label>
          <input id="su-email" type="email" autoComplete="email" value={form.email} onChange={set("email")} placeholder="you@example.com" className={inputCls(Boolean(errors.email))} />
          {errors.email ? <p className="mt-1.5 text-xs text-rose">{errors.email}</p> : null}
        </div>
        <div>
          <label htmlFor="su-password" className={labelCls}>
            Password
          </label>
          <input id="su-password" type="password" autoComplete="new-password" value={form.password} onChange={set("password")} className={inputCls(Boolean(errors.password))} />
          {form.password ? (
            <div className="mt-2.5 flex items-center gap-3">
              <div className="flex flex-1 gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={cx(
                      "h-1 flex-1 rounded-full",
                      i < strength
                        ? strength <= 1
                          ? "bg-rose"
                          : strength === 2
                            ? "bg-amber"
                            : "bg-mint"
                        : "bg-white/10",
                    )}
                  />
                ))}
              </div>
              <span className="text-xs text-dim">{strengthLabels[strength]}</span>
            </div>
          ) : null}
          {errors.password ? <p className="mt-1.5 text-xs text-rose">{errors.password}</p> : null}
        </div>
        <div>
          <label htmlFor="su-confirm" className={labelCls}>
            Confirm password
          </label>
          <input id="su-confirm" type="password" autoComplete="new-password" value={form.confirm} onChange={set("confirm")} className={inputCls(Boolean(errors.confirm))} />
          {errors.confirm ? <p className="mt-1.5 text-xs text-rose">{errors.confirm}</p> : null}
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
          <input
            type="checkbox"
            checked={over18}
            onChange={() => setOver18((v) => !v)}
            className="mt-0.5 h-4 w-4 shrink-0 appearance-none rounded border border-line bg-surface-2 checked:border-violet checked:bg-violet"
          />
          <span>
            I confirm I am {site.minimumAge} or over and I accept the{" "}
            <Link href="/terms" className="text-violet-soft hover:underline">
              terms of sale
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="text-violet-soft hover:underline">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.over18 ? <p className="text-xs text-rose">{errors.over18}</p> : null}
        <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
          <input
            type="checkbox"
            checked={marketing}
            onChange={() => setMarketing((v) => !v)}
            className="mt-0.5 h-4 w-4 shrink-0 appearance-none rounded border border-line bg-surface-2 checked:border-violet checked:bg-violet"
          />
          Email me new arrivals and restocks. One a fortnight, unsubscribe any time.
        </label>
      </div>

      <button
        type="submit"
        className="mt-7 w-full rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
      >
        Create account
      </button>

      <p className="mt-6 text-center text-sm text-muted">
        Already registered?{" "}
        <Link href="/login" className="font-semibold text-violet-soft hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
