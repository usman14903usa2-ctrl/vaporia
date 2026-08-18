import type { Metadata } from "next";
import { PolicyPage } from "@/components/store/PolicyPage";
import { getPolicy } from "@/lib/policies";

const policy = getPolicy("privacy");

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What VapePuffs collects, why, how long it is kept and who else sees it.",
};

export default function Page() {
  return <PolicyPage policy={policy} />;
}
