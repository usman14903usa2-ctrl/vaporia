import type { Metadata } from "next";
import { PolicyPage } from "@/components/store/PolicyPage";
import { getPolicy } from "@/lib/policies";

const policy = getPolicy("terms");

export const metadata: Metadata = {
  title: "Terms of sale",
  description: "The terms of sale between you and VapePuffs Retail Ltd.",
};

export default function Page() {
  return <PolicyPage policy={policy} />;
}
