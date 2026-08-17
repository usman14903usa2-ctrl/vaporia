import type { Metadata } from "next";
import { LoginForm } from "@/components/store/AuthForms";
import { AuthAside } from "@/components/store/AuthAside";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your VapePuffs account to track orders, manage subscriptions and use saved addresses.",
};

export default function LoginPage() {
  return (
    <div className="container-x grid gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
      <div className="mx-auto w-full max-w-md">
        <LoginForm />
      </div>
      <AuthAside />
    </div>
  );
}
