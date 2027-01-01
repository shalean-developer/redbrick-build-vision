import { PageHead } from "@/components/PageHead";
import { pageMetadata } from "@/lib/seo";
import { businessAddress, legalName, primaryBusinessPhone, primaryPhoneDisplay, siteName } from "@/lib/site";

export const metadata = pageMetadata("/privacy-policy", "Privacy Policy | Team Edlick Construction",
  "What personal information Team Edlick Construction collects through this website, why we need it, who can see it and how to have it corrected or deleted.");

export default function PrivacyPage() {
  return (
    <>
      <PageHead title="Privacy policy" lead="Last updated: December 2026" trail={[{ name: "Privacy policy", path: "/privacy-policy" }]} />
      <section className="band"><div className="wrap article">
        <p>{siteName} ({legalName}) is responsible for the personal information you give us through this website.</p>
        <h2>What we collect</h2>
        <ul><li>Your name, phone number and email address.</li><li>Details of your project: the service, location, description and, if you choose, your budget.</li><li>Photos, drawings or documents you attach.</li><li>If you ask about work, your trade, experience and CV.</li></ul>
        <h2>Why we use it</h2>
        <ul><li>To answer you, assess the work and prepare a quotation.</li><li>To carry out and keep records of work you ask us to do.</li><li>To consider you for work, if you applied.</li><li>To meet legal obligations.</li></ul>
        <p>We do not use it for marketing unless you ask us to.</p>
        <h2>Where it goes</h2>
        <p>Your request is stored in a private database for this website, which only authorised staff can open. We may also receive it by email through our email provider, Resend, which may process it outside South Africa. If you contact us on WhatsApp, WhatsApp&apos;s own privacy policy applies as well.</p>
        <p>We do not sell or rent personal information. We may share what is necessary with people who help us do the work you asked for, or where the law requires it.</p>
        <h2>How we protect it</h2>
        <p>Staff sign in with their own accounts, uploaded files are not public, and connections to the site are encrypted. To limit spam, we briefly keep a scrambled form of your network address that cannot be read back as an address. No system is completely secure, so please do not send information we do not need, such as identity numbers or bank details.</p>
        <h2>Cookies</h2>
        <p>This website does not use advertising or analytics cookies. One cookie is set when staff sign in.</p>
        <h2>Your rights</h2>
        <p>You may ask what information we hold about you, and ask us to correct or delete it. We delete information that we no longer need for the purposes above. Copies in our nightly backups are removed after 14 days. If you are not satisfied with our answer, you can complain to the Information Regulator of South Africa.</p>
        <h2>Contact</h2>
        <p>{siteName}<br />{businessAddress.displayLines.map((l) => <span key={l}>{l}<br /></span>)}<a href={`tel:${primaryBusinessPhone}`}>{primaryPhoneDisplay}</a></p>
      </div></section>
    </>
  );
}
