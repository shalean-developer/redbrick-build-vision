import Link from "next/link";
import { Header } from "./Header";
import { services } from "@/lib/services";
import { businessAddress, mapUrl, openingHours, primaryBusinessPhone, primaryPhoneDisplay, publicPath, reviewsUrl, secondaryBusinessPhone, secondaryPhoneDisplay, siteName, slogan, whatsappUrl } from "@/lib/site";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="has-quick">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="footer">
        <div className="wrap">
          <div className="cols">
            <div>
              <Link className="plate" href="/"><img src={publicPath("/brand/teamedlick-logo.svg")} width={1704} height={734} alt={`${siteName}: ${slogan}. Home`} loading="lazy" /></Link>
              <address style={{ fontStyle: "normal" }}>
                {businessAddress.displayLines.map((l) => <div key={l}>{l}</div>)}
                <div style={{ marginTop: 10 }}><a href={`tel:${primaryBusinessPhone}`}>Sam: {primaryPhoneDisplay}</a></div>
                <div><a href={`tel:${secondaryBusinessPhone}`}>Bishop: {secondaryPhoneDisplay}</a></div>
              </address>
            </div>
            <nav aria-label="Services"><h2>Services</h2><ul>{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul></nav>
            <nav aria-label="Company"><h2>Company</h2><ul>
              <li><Link href="/projects">Projects</Link></li><li><Link href="/about">About us</Link></li><li><Link href="/locations">Areas we serve</Link></li><li><Link href="/locations/cape-town">Builders in Cape Town</Link></li><li><Link href="/blog">Building guides</Link></li>
              <li><Link href="/faq">Questions</Link></li><li><Link href="/careers">Work with us</Link></li><li><Link href="/partners/shalean-cleaning-services">Cleaning referrals</Link></li>
            </ul></nav>
            <nav aria-label="Get in touch"><h2>Get in touch</h2><ul>
              <li><Link href="/contact">Request a quote</Link></li><li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href={reviewsUrl} target="_blank" rel="noopener noreferrer">Google reviews</a></li>
              <li><a href={mapUrl} target="_blank" rel="noopener noreferrer">Find us on Google Maps</a></li>
            </ul>
              <dl className="hours">{openingHours.map((h) => <div key={h.label}><dt>{h.label}</dt><dd>{h.text}</dd></div>)}</dl></nav>
          </div>
          <div className="base">
            <span>© {new Date().getFullYear()} {siteName}</span>
            <span><Link href="/privacy-policy">Privacy policy</Link>&emsp;<Link href="/terms-conditions">Terms and conditions</Link></span>
          </div>
        </div>
      </footer>
      <div className="quick" role="region" aria-label="Quick contact">
        <Link className="btn" href="/contact#quote">Get a quote</Link>
        <a className="btn line" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
    </div>
  );
}
