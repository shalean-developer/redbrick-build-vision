import { ArrowRight, MessageCircle } from "lucide-react";
import { serviceOptions } from "@/lib/enquiry";
import { isPreview, primaryBusinessPhone, primaryPhoneDisplay, publicPath, whatsappUrl } from "@/lib/site";

/** Starts a quote. It is a plain GET form, so it works before any script has loaded. */
export function QuoteBand({ title = "Tell us what you want to build or fix", service, about }: { title?: string; service?: string; about?: string }) {
  return (
    <section className="band dark">
      <div className="wrap split">
        <div className="flow">
          <h2>{title}</h2>
          <p className="lead">Send the location, a few photos and a short description. We will tell you what we need to price it properly.</p>
          <p><a className="phone" href={`tel:${primaryBusinessPhone}`}>{primaryPhoneDisplay}</a></p>
          <a className="btn line" href={whatsappUrl(about)} target="_blank" rel="noopener noreferrer"><MessageCircle className="icon" aria-hidden />Message us on WhatsApp</a>
        </div>
        <form className="form" action={publicPath(isPreview ? "/contact/" : "/contact")} method="get">
          <div className="field">
            <label htmlFor="start-service">What do you need?</label>
            <select id="start-service" name="service" defaultValue={service ?? "Not sure yet"}>{serviceOptions.map((s) => <option key={s}>{s}</option>)}</select>
          </div>
          <button className="btn" type="submit">Start my quote request<ArrowRight className="icon" aria-hidden /></button>
        </form>
      </div>
    </section>
  );
}
