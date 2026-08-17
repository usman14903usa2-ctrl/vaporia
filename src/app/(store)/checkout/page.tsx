import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/store/CheckoutFlow";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Secure checkout"
        title="Nearly there"
        lead="Four short steps. The age check is a legal requirement and passes automatically for most people."
        trail={[{ label: "Home", href: "/" }, { label: "Basket", href: "/cart" }, { label: "Checkout" }]}
        hue={152}
      />
      <div className="container-x py-12">
        <CheckoutFlow />
      </div>
    </>
  );
}
