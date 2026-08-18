import type { Metadata } from "next";
import { PolicyPage } from "@/components/store/PolicyPage";
import { getPolicy } from "@/lib/policies";

const policy = getPolicy("age-verification");

export const metadata: Metadata = {
  title: "Age verification policy",
  description: "Why VapePuffs verifies age, how the check works, and what data is kept afterwards.",
};

export default function Page() {
  return <PolicyPage policy={policy} />;
}
