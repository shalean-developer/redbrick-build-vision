import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHead } from "@/components/PageHead";
import { openRoles } from "@/lib/careers";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";

export const metadata = pageMetadata("/careers", "Work With Team Edlick | Construction Jobs Cape Town",
  "Open construction jobs at Team Edlick: site manager, skilled carpenter and construction supervisor. Send your trade, experience and CV.");

export default function CareersPage() {
  const roles = openRoles;
  return (
    <>
      <PageHead title="Work with Team Edlick" lead="If you know your trade and take care of a site, we would like to hear from you." trail={[{ name: "Work with us", path: "/careers" }]} />
      <section className="band"><div className="wrap split r start">
        <div className="flow">
          <h2>{roles.length ? "Open roles" : "No advertised roles right now"}</h2>
          {roles.length ? roles.map((r) => <div className="note flow" key={r.title}><h3>{r.title}</h3><p className="muted">{r.type}, {r.location}</p><p>{r.description}</p></div>) : <p>You can still send us your details. We will contact you if work comes up that suits your experience.</p>}
          <h3>Another trade?</h3><p>Send us your details anyway. These are the trades we work with.</p>
          <ul className="ticks">{services.map((s) => <li key={s.slug}>{s.name}</li>)}</ul>
        </div>
        <EnquiryForm kind="career" />
      </div></section>
    </>
  );
}
