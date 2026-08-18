import type { Metadata } from "next";
import { PolicyPage } from "@/components/store/PolicyPage";
import { getPolicy } from "@/lib/policies";

const policy = getPolicy("returns");

export const metadata: Metadata = {
  title: "Returns & refunds",
  description: "Thirty-day returns on sealed items, twelve-month hardware warranty, and exactly what we cannot take back.",
};

export default function Page() {
  return <PolicyPage policy={policy} />;
}
