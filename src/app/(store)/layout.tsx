import { AgencyBanner } from "@/components/store/AgencyBanner";
import { Header } from "@/components/store/Header";
import { Footer } from "@/components/store/Footer";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AgencyBanner />
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
