import type { Metadata } from "next";
import { PolicyPage } from "@/components/store/PolicyPage";
import { getPolicy } from "@/lib/policies";

const policy = getPolicy("accessibility");

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Our WCAG 2.2 AA commitment, the gaps we know about, and how to report a problem.",
};

export default function Page() {
  return <PolicyPage policy={policy} />;
}
