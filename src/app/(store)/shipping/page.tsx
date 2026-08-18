import type { Metadata } from "next";
import { PolicyPage } from "@/components/store/PolicyPage";
import { getPolicy } from "@/lib/policies";

const policy = getPolicy("shipping");

export const metadata: Metadata = {
  title: "Shipping & delivery",
  description: "Delivery costs, cut-off times, the age-verified signature requirement and where VapePuffs ships.",
};

export default function Page() {
  return <PolicyPage policy={policy} />;
}
