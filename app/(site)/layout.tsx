import { JsonLd } from "@/components/JsonLd";
import { Shell } from "@/components/Shell";
import { siteSchema } from "@/lib/schema";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={siteSchema} /><Shell>{children}</Shell></>;
}
