import type { Metadata } from "next";
import { AccountView } from "@/components/store/AccountView";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Your account",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return (
    <>
      <PageHeader
        eyebrow="Your account"
        title="Orders, saved items and settings"
        trail={[{ label: "Home", href: "/" }, { label: "Account" }]}
      />
      <div className="container-x py-12">
        <AccountView />
      </div>
    </>
  );
}
