import type { Metadata } from "next";
import { WishlistView } from "@/components/store/WishlistView";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Saved items",
  description: "Products you have saved for later.",
  robots: { index: false, follow: false },
};

export default function WishlistPage() {
  return (
    <>
      <PageHeader
        eyebrow="Your account"
        title="Saved for later"
        lead="Everything you have starred. Saved items are kept in this browser — sign in to keep them across devices."
        trail={[{ label: "Home", href: "/" }, { label: "Saved items" }]}
        hue={340}
      />
      <div className="container-x py-12">
        <WishlistView />
      </div>
    </>
  );
}
