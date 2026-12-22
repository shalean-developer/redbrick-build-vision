import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { SAFE_PARTNER_OUTBOUND_REL, SHALEAN_WEBSITE_URL } from "@/lib/partners";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/partners/shalean-cleaning-services", "Cleaning After Building Work: Shalean Referral | Team Edlick",
  "Our quotes cover building work, not a full clean afterwards. When clients ask, we may suggest Shalean Cleaning Services, which they hire separately.");

export default function PartnerPage() {
  return (
    <>
      <PageHead title="Cleaning after building work" lead="Our quotes cover the building work. For a full clean afterwards, we may suggest Shalean Cleaning Services." trail={[{ name: "Cleaning referrals", path: "/partners/shalean-cleaning-services" }]} />
      <section className="band"><div className="wrap article">
        <h2>How the referral works</h2>
        <p>Shalean Cleaning Services is a separate business. We do not employ its staff, set its prices or manage its bookings. You hire and pay it directly.</p>
        <h2>When it can help</h2>
        <ul><li>After dusty work such as renovation, tiling or painting, before furniture goes back.</li><li>When you want a thorough clean that is not part of our quote.</li><li>Before tenants, guests or staff move in.</li></ul>
        <p>A referral is a starting point, not a guarantee of availability or results. Please confirm the service and price with Shalean before they come to site.</p>
        <div className="btns more"><a className="btn" href={SHALEAN_WEBSITE_URL} target="_blank" rel={SAFE_PARTNER_OUTBOUND_REL}>Visit shalean.com</a><Link className="btn line" href="/contact">Request a building quote</Link></div>
      </div></section>
    </>
  );
}
