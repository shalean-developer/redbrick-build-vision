import Link from "next/link";
import { Header } from "./Header";
import { services } from "@/lib/services";
import { businessAddress, primaryBusinessPhone, primaryPhoneDisplay, publicPath, secondaryBusinessPhone, secondaryPhoneDisplay, siteName, whatsappUrl } from "@/lib/site";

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
              <Link className="plate" href="/"><img src={publicPath("/brand/teamedlick-wordmark.png")} width={354} height={176} alt={`${siteName}, home`} loading="lazy" /></Link>
              <address style={{ fontStyle: "normal" }}>
                {businessAddress.displayLines.map((l) => <div key={l}>{l}</div>)}
                <div style={{ marginTop: 10 }}><a href={`tel:${primaryBusinessPhone}`}>Sam: {primaryPhoneDisplay}</a></div>
                <div><a href={`tel:${secondaryBusinessPhone}`}>Bishop: {secondaryPhoneDisplay}</a></div>
              </address>
            </div>
            <nav aria-label="Services"><h2>Services</h2><ul>{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul></nav>
            <nav aria-label="Company"><h2>Company</h2><ul>
              <li><Link href="/projects">Projects</Link></li><li><Link href="/about">About us</Link></li><li><Link href="/blog">Building guides</Link></li>
              <li><Link href="/faq">Questions</Link></li><li><Link href="/careers">Work with us</Link></li><li><Link href="/partners/shalean-cleaning-services">Cleaning referrals</Link></li>
            </ul></nav>
            <nav aria-label="Areas and contact"><h2>Get in touch</h2><ul>
              <li><Link href="/contact">Request a quote</Link></li><li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><Link href="/locations/cape-town">Cape Town</Link></li><li><Link href="/locations/bellville">Bellville</Link></li>
            </ul></nav>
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
