import type { Metadata } from "next";
import { AgencyHeader, AgencyFooter } from "@/components/agency/Shell";
import { agency } from "@/lib/agency";

export const metadata: Metadata = {
  title: {
    default: `${agency.name} — eCommerce design & build`,
    template: `%s · VapePuffs Commerce Studio`,
  },
  description: agency.intro,
};

export default function AgencyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="agency-scope">
      <AgencyHeader />
      <main id="main">{children}</main>
      <AgencyFooter />
    </div>
  );
}
