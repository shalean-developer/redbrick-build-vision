"use client";

import { useEffect, useRef, useState } from "react";
import { acceptedFiles, budgets, checkEnquiry, enquiryText, readEnquiry, serviceOptions, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";
import { isPreview, primaryBusinessPhone, primaryPhoneDisplay } from "@/lib/site";

const order = ["service", "location", "message", "budget", "name", "phone", "email"] as const;

export function EnquiryForm({ kind }: { kind: "quote" | "career" }) {
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [tried, setTried] = useState(false);
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<{ reference: string } | null>(null);
  const quote = kind === "quote";

  const read = () => { const data = new FormData(form.current!); return readEnquiry((k) => data.get(k)); };

  // Keeps a service chosen on another page.
  useEffect(() => {
    const wanted = new URLSearchParams(location.search).get("service");
    const select = form.current?.elements.namedItem("service");
    if (select instanceof HTMLSelectElement && wanted && serviceOptions.includes(wanted)) select.value = wanted;
  }, []);
  useEffect(() => { if (sent) done.current?.focus(); }, [sent]);

  const show = (found: EnquiryErrors) => {
    setErrors(found);
    const first = order.find((k) => found[k]);
    if (first) (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
    return !first;
  };

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    setTried(true); setProblem("");
    const enquiry: Enquiry = read();
    if (!show(checkEnquiry(enquiry))) return;
    if (isPreview) {
      const text = `Hi Team Edlick, I'd like to send a ${quote ? "quote request" : "job application"}.\n\n${enquiryText(enquiry)}`;
      window.open(`https://wa.me/${primaryBusinessPhone.slice(1)}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/contact", { method: "POST", body: new FormData(form.current!) });
      const result = (await response.json().catch(() => ({}))) as { error?: string; fields?: EnquiryErrors; reference?: string };
      if (response.ok) return setSent({ reference: result.reference ?? "" });
      setProblem(result.error ?? "Your request was not sent. Please try again.");
      if (result.fields) show(result.fields);
    } catch {
      setProblem(`Your request was not sent. Check your connection and try again, or call ${primaryPhoneDisplay}.`);
    } finally { setBusy(false); }
  }

  if (sent) return (
    <div className="form" ref={done} tabIndex={-1} role="status">
      <h2>{quote ? "We have your request" : "We have your application"}</h2>
      {sent.reference && <p>Your reference is <strong>{sent.reference}</strong>. Please keep it.</p>}
      <p>{quote ? "We will read it and contact you to ask questions, arrange a site visit or send a quote. Nothing is booked and there is nothing to pay." : "We will contact you if there is work that suits your experience."}</p>
      <p>Need to add something? Call <a href={`tel:${primaryBusinessPhone}`}>{primaryPhoneDisplay}</a>{sent.reference && " and give your reference"}.</p>
    </div>
  );

  const error = (k: keyof Enquiry) => <p className="err" id={`${k}-err`}>{errors[k]}</p>;
  const props = (k: keyof Enquiry) => ({ id: k, name: k, "aria-invalid": errors[k] ? true : undefined, "aria-describedby": `${k}-err` });

  return (
    <form className="form" ref={form} onSubmit={submit} onChange={() => tried && setErrors(checkEnquiry(read()))} noValidate>
      <input type="hidden" name="kind" value={kind} />
      {quote ? (
        <fieldset>
          <legend>The work</legend>
          <div className="field"><label htmlFor="service">Service</label><select {...props("service")} defaultValue=""><option value="" disabled>Choose a service</option>{serviceOptions.map((s) => <option key={s}>{s}</option>)}</select>{error("service")}</div>
          <div className="field"><label htmlFor="location">Where is the property?</label><input {...props("location")} maxLength={160} autoComplete="address-level2" />{error("location")}</div>
          <div className="field"><label htmlFor="message">Describe the project</label><small id="message-hint">What needs doing, rough sizes, and when you would like it done.</small><textarea {...props("message")} aria-describedby="message-hint message-err" maxLength={5000} />{error("message")}</div>
          <div className="field"><label htmlFor="budget">Estimated budget (optional)</label><select {...props("budget")} defaultValue=""><option value="">Prefer not to say</option>{budgets.map((b) => <option key={b}>{b}</option>)}</select>{error("budget")}</div>
          {!isPreview && <div className="field"><label htmlFor="files">Photos or drawings (optional)</label><small id="files-hint">Up to 5 files, 8 MB each. JPG, PNG, WebP or PDF.</small><input id="files" name="files" type="file" multiple accept={acceptedFiles} aria-describedby="files-hint" /></div>}
        </fieldset>
      ) : (
        <fieldset>
          <legend>Your experience</legend>
          <div className="field"><label htmlFor="service">Trade or role (optional)</label><input {...props("service")} maxLength={80} />{error("service")}</div>
          <div className="field"><label htmlFor="message">Tell us about your experience</label><textarea {...props("message")} maxLength={5000} />{error("message")}</div>
          {!isPreview && <div className="field"><label htmlFor="files">CV (optional)</label><small id="files-hint">PDF or a clear photo, up to 8 MB.</small><input id="files" name="files" type="file" accept={acceptedFiles} aria-describedby="files-hint" /></div>}
        </fieldset>
      )}
      <fieldset>
        <legend>Your details</legend>
        <div className="field"><label htmlFor="name">Name</label><input {...props("name")} maxLength={120} autoComplete="name" />{error("name")}</div>
        <div className="pair">
          <div className="field"><label htmlFor="phone">Phone number</label><input {...props("phone")} type="tel" maxLength={30} autoComplete="tel" />{error("phone")}</div>
          <div className="field"><label htmlFor="email">Email address</label><input {...props("email")} type="email" maxLength={254} autoComplete="email" />{error("email")}</div>
        </div>
      </fieldset>
      <div className="trap" aria-hidden="true"><label>Leave this empty<input name="company_website" tabIndex={-1} autoComplete="off" /></label></div>
      {problem && <p className="alert" role="alert">{problem}</p>}
      <button className="btn" type="submit" disabled={busy}>{isPreview ? "Continue on WhatsApp" : busy ? "Sending…" : quote ? "Send my request" : "Send my application"}</button>
      <p className="muted">{isPreview ? "This is a preview site. Your details open in WhatsApp for you to check and send." : <>We use your details only to answer you. Read our <a href="/privacy-policy">privacy policy</a>.</>}</p>
    </form>
  );
}
