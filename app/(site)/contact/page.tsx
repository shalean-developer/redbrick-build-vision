import { MessageCircle, Phone } from "lucide-react";
import { Crumbs } from "@/components/PageHead";
import { EnquiryForm } from "@/components/EnquiryForm";
import { pageMetadata } from "@/lib/seo";
import { businessAddress, isPreview, mapUrl, openingHours, primaryBusinessPhone, primaryPhoneDisplay, secondaryBusinessPhone, secondaryPhoneDisplay, whatsappUrl } from "@/lib/site";

export const metadata = pageMetadata("/contact", "Request a Building Quote in Cape Town | Contact Team Edlick",
  "Request a quote from Team Edlick Construction. Send your location, photos and project details, or call 068 594 3091. 17 Postma St, Bellville, Cape Town.");

export default function ContactPage() {
  return (
    <section className="band stone" style={{ paddingTop: "clamp(26px, 3vw, 44px)" }}><div className="wrap">
      <Crumbs trail={[{ name: "Contact", path: "/contact" }]} />
      <div className="split r start">
        <div className="flow">
          <h1>Request a quote or talk to us</h1>
          <p className="lead">The more we know about the site, the better the first answer. {isPreview ? "Photos can follow on WhatsApp." : "Photos help a lot."}</p>
          <p><a className="phone" href={`tel:${primaryBusinessPhone}`}>{primaryPhoneDisplay}</a></p>
          <div className="btns">
            <a className="btn line" href={`tel:${primaryBusinessPhone}`}><Phone className="icon" aria-hidden />Call Sam</a>
            <a className="btn line" href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><MessageCircle className="icon" aria-hidden />WhatsApp</a>
          </div>
          <dl className="facts">
            <div><dt>Office</dt><dd>{businessAddress.displayLines.map((l) => <div key={l}>{l}</div>)}<a href={mapUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></dd></div>
            <div><dt>Hours</dt><dd>{openingHours.map((h) => <div key={h.label}>{h.label}: {h.text}</div>)}</dd></div>
            <div><dt>Second contact</dt><dd>Bishop, <a href={`tel:${secondaryBusinessPhone}`}>{secondaryPhoneDisplay}</a></dd></div>
          </dl>
          <h2 style={{ fontSize: "1.4rem" }}>What happens next</h2>
          <ul className="ticks"><li>We read your request and look at the photos.</li><li>We ask questions, or arrange to see the site.</li><li>You receive a written quote to consider.</li></ul>
        </div>
        <div id="quote"><h2 className="vh">Quote request form</h2><EnquiryForm kind="quote" /></div>
      </div>
    </div></section>
  );
}
