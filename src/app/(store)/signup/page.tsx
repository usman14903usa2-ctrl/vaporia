import type { Metadata } from "next";
import { SignupForm } from "@/components/store/AuthForms";
import { AuthAside } from "@/components/store/AuthAside";

export const metadata: Metadata = {
  title: "Create an account",
  description:
    "Create a VapePuffs account for faster checkout, order tracking, subscriptions at 10% off and one reward point per pound spent.",
};

export default function SignupPage() {
  return (
    <div className="container-x grid gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
      <div className="mx-auto w-full max-w-md">
        <SignupForm />
      </div>
      <AuthAside />
    </div>
  );
}
