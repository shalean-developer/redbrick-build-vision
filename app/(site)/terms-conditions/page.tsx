import { PageHead } from "@/components/PageHead";
import { pageMetadata } from "@/lib/seo";
import { businessAddress, primaryBusinessPhone, primaryPhoneDisplay, siteName, vatNote } from "@/lib/site";

export const metadata = pageMetadata("/terms-conditions", "Terms and Conditions | Team Edlick Construction",
  "Terms for Team Edlick Construction's services: quotations, payment, timelines, warranties, liability and changes to the work.");

/** Rewritten on 22 December 2026 at the owner's request. Not reviewed by a lawyer. See docs/release-2.0.md for what changed and why. */
export default function TermsPage() {
  return (
    <>
      <PageHead title="Terms and conditions" lead="Last updated: 22 December 2026" trail={[{ name: "Terms and conditions", path: "/terms-conditions" }]} />
      <section className="band"><div className="wrap article">
        <h2>1. About these terms</h2>
        <p>These terms apply when you accept a quotation from {siteName}. If your quotation or a signed agreement says something different, the quotation or agreement applies. Nothing here takes away rights you have under South African law, including the Consumer Protection Act.</p>
        <h2>2. Services</h2>
        <p>{siteName} provides construction and related services, including:</p>
        <ul><li>General construction</li><li>Renovations and remodelling</li><li>Painting</li><li>Plumbing</li><li>Tiling and waterproofing</li><li>Paving, decking and flooring</li></ul>
        <h2>3. Quotations and pricing</h2>
        <p>A quotation is valid for 30 days unless it says otherwise. It covers only the work listed in it. {vatNote}</p>
        <p>After you accept, the price changes only if the work changes or something hidden is found. We explain the reason and the cost, and carry on with that part only once you have agreed in writing.</p>
        <h2>4. Payment</h2>
        <p>Your quotation or agreement sets out the payment terms. Unless it says otherwise:</p>
        <ul><li>We may ask for a deposit before work starts</li><li>We may ask for progress payments at agreed stages</li><li>The final payment is due when the work is complete</li><li>We charge interest on late payments only if that was agreed in writing, and never above the legal limit</li></ul>
        <h2>5. Timing</h2>
        <p>We aim to finish within the agreed time. Weather, material shortages and other things outside our control can cause delays. We will tell you promptly if that happens.</p>
        <h2>6. Workmanship and repairs</h2>
        <p>We stand by our workmanship. If our work is defective, tell us and we will put it right. Any longer or more specific warranty period is written in your quotation or agreement.</p>
        <p>For repair and maintenance work, new parts that we install, and the labour to install them, are covered for at least three months from installation, as the Consumer Protection Act requires. This does not cover damage caused by misuse, neglect or normal wear.</p>
        <h2>7. Insurance and liability</h2>
        <p>If you need insurance cover for your project, ask us for our current insurance details before work starts.</p>
        <p>As far as the law allows, our liability is limited to the value of the work we quoted for, and we are not responsible for indirect losses. This does not limit our liability for injury or death, for gross negligence, or for anything else that the law does not allow us to limit.</p>
        <h2>8. Changes to these terms</h2>
        <p>We may update these terms. The version on this page on the day you accept your quotation is the one that applies to your project.</p>
        <h2>9. Contact information</h2>
        <p>{siteName}<br />{businessAddress.displayLines.map((l) => <span key={l}>{l}<br /></span>)}<a href={`tel:${primaryBusinessPhone}`}>{primaryPhoneDisplay}</a></p>
      </div></section>
    </>
  );
}
