import type { Metadata } from "next";
import { CartView } from "@/components/store/CartView";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Your basket",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <>
      <PageHeader
        eyebrow="Checkout"
        title="Your basket"
        trail={[{ label: "Home", href: "/" }, { label: "Basket" }]}
        hue={200}
      />
      <div className="container-x py-12">
        <CartView />
      </div>
    </>
  );
}
