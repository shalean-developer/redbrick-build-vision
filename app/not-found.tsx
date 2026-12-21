import Link from "next/link";
import { Shell } from "@/components/Shell";

export const metadata = { title: "Page not found", robots: { index: false, follow: true } };
export default function NotFound() {
  return (
    <Shell>
      <section className="band"><div className="wrap flow">
        <h1>We cannot find that page</h1>
        <p className="lead">The link may be old or mistyped. These should help.</p>
        <div className="btns"><Link className="btn" href="/services">See our services</Link><Link className="btn line" href="/projects">See our projects</Link><Link className="btn line" href="/contact">Contact us</Link></div>
      </div></section>
    </Shell>
  );
}
