import { PageHead } from "@/components/PageHead";
import { pageMetadata } from "@/lib/seo";
import { businessAddress, primaryBusinessPhone, primaryPhoneDisplay, siteName } from "@/lib/site";

export const metadata = pageMetadata("/terms-conditions", "Terms and Conditions | Team Edlick Construction",
  "Terms for Team Edlick Construction's services: quotations, payment, timelines, warranties, liability and changes to the work.");

/** The wording of the terms is the owner's. Only the layout and the business address were changed in 2026. */
export default function TermsPage() {
  return (
    <>
      <PageHead title="Terms and conditions" lead="Last updated: October 2025" trail={[{ name: "Terms and conditions", path: "/terms-conditions" }]} />
      <section className="band"><div className="wrap article">
        <h2>1. Agreement to terms</h2>
        <p>By accessing and using {siteName}&apos;s services, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.</p>
        <h2>2. Services</h2>
        <p>{siteName} provides construction and related services including but not limited to:</p>
        <ul><li>General construction</li><li>Renovations and remodeling</li><li>Painting services</li><li>Plumbing</li><li>Tiling and waterproofing</li><li>Paving and decking</li></ul>
        <h2>3. Quotations and pricing</h2>
        <p>All quotations are valid for 30 days unless otherwise stated. Prices are subject to change based on material costs, project scope changes, or unforeseen circumstances. Any variations to the original quotation will be communicated and agreed upon in writing.</p>
        <h2>4. Payment terms</h2>
        <p>Unless otherwise agreed in writing:</p>
        <ul><li>A deposit may be required before work commences</li><li>Progress payments may be requested at agreed milestones</li><li>Final payment is due upon completion of the project</li><li>Late payments may incur interest charges</li></ul>
        <h2>5. Project timeline</h2>
        <p>We strive to complete all projects within the agreed timeline. However, completion dates may be affected by weather conditions, material availability, or other factors beyond our control. We will communicate any delays promptly.</p>
        <h2>6. Warranties</h2>
        <p>We guarantee the quality of our workmanship. Specific warranty periods will be outlined in your project agreement. Warranties do not cover damage resulting from misuse, neglect, or normal wear and tear.</p>
        <h2>7. Liability</h2>
        <p>{siteName} maintains appropriate insurance coverage. Our liability is limited to the value of the services provided. We are not liable for indirect or consequential damages.</p>
        <h2>8. Changes to terms</h2>
        <p>We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to our website. Your continued use of our services constitutes acceptance of any changes.</p>
        <h2>9. Contact information</h2>
        <p>{siteName}<br />{businessAddress.displayLines.map((l) => <span key={l}>{l}<br /></span>)}<a href={`tel:${primaryBusinessPhone}`}>{primaryPhoneDisplay}</a></p>
      </div></section>
    </>
  );
}
