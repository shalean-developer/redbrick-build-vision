import Image from "next/image";
import Link from "next/link";
import { Faqs } from "@/components/Faqs";
import { ProjectCard } from "@/components/ProjectCard";
import { QuoteBand } from "@/components/QuoteBand";
import { serviceImage } from "@/lib/projects";
import { getService, generalFaqs, process } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { reviewsUrl, writeReviewUrl } from "@/lib/site";
import { getProjects, getTestimonials } from "@/lib/server/content";

export const revalidate = 3600;
export const metadata = pageMetadata("/", "Team Edlick Construction | Building & Renovations Cape Town",
  "Bellville building team for construction, renovations, tiling, waterproofing, paving, painting, decking and plumbing across Cape Town. Request a written quote.",
  { keywords: ["construction Cape Town", "renovations Cape Town", "building contractor Bellville", "tiling Cape Town", "waterproofing Cape Town", "paving Cape Town"] });

function Brick({ slug, sizes, priority }: { slug: string; sizes: string; priority?: boolean }) {
  return <Link className="brick" href={`/services/${slug}`}><Image src={serviceImage(slug).src} alt="" sizes={sizes} priority={priority} /><span>{getService(slug)!.name}</span></Link>;
}
const All = () => <Link className="brick solid" href="/services"><span>All services</span></Link>;

export default function HomePage() {
  const projects = getProjects().slice(0, 3);
  const testimonials = getTestimonials();
  const desktop = "(min-width: 860px) 25vw, 1px";
  // Phone rows hold one wide and one narrow photo. The narrow one is cropped to fit its height, so it needs more than its 35% share.
  const wide = "(min-width: 860px) 1px, 65vw";
  const narrow = "(min-width: 860px) 1px, 45vw";
  return (
    <>
      <section className="hero dark">
        <div className="wrap">
          <div className="words">
            <h1>Building and renovation work in Cape Town, done in the right order</h1>
            <div>
              <p className="lead">From brickwork to the last coat of paint, Team Edlick coordinates the trades your project needs. You get a written quote that says what is included and what is not.</p>
              <div className="btns"><Link className="btn" href="/contact#quote">Request a quote</Link><Link className="btn line" href="/projects">See our work</Link></div>
            </div>
          </div>
          <nav className="wall wide-wall" aria-label="Services, with photos of our work">
            <div className="course"><Brick slug="construction" sizes={desktop} priority /><Brick slug="paving" sizes={desktop} priority /><Brick slug="decking-flooring" sizes={desktop} priority /><Brick slug="painting" sizes={desktop} priority /></div>
            <div className="course"><Brick slug="plumbing" sizes={desktop} /><Brick slug="renovations" sizes={desktop} /><Brick slug="waterproofing" sizes={desktop} /><Brick slug="tiling" sizes={desktop} /><All /></div>
          </nav>
          <nav className="wall slim-wall" aria-label="Services, with photos of our work">
            <div className="course"><Brick slug="construction" sizes={wide} priority /><Brick slug="plumbing" sizes={narrow} /></div>
            <div className="course"><Brick slug="tiling" sizes={narrow} /><Brick slug="paving" sizes={wide} /></div>
            <div className="course"><Brick slug="waterproofing" sizes={wide} /><Brick slug="renovations" sizes={narrow} /></div>
            <div className="course"><Brick slug="painting" sizes={narrow} /><Brick slug="decking-flooring" sizes={wide} /></div>
          </nav>
        </div>
      </section>

      <section className="band">
        <div className="wrap split start">
          <div className="flow">
            <h2>A Bellville team for homes and business premises</h2>
            <p className="lead">Most building problems start where one trade hands over to the next: tiles laid before the waterproofing is checked, or walls closed before the pipes are tested. We plan the whole job, so each step is finished before the next one covers it.</p>
            <p><Link href="/about">More about Team Edlick</Link></p>
          </div>
          <dl className="facts">
            <div><dt>Based in</dt><dd>17 Postma Street, Bellville</dd></div>
            <div><dt>We work for</dt><dd>Homeowners, landlords and businesses</dd></div>
            <div><dt>Areas</dt><dd><Link href="/locations">Cape Town and surrounding suburbs</Link></dd></div>
            <div><dt>Quotes</dt><dd>Written, with assumptions and exclusions listed</dd></div>
          </dl>
        </div>
      </section>

      <section className="band stone">
        <div className="wrap">
          <div className="head"><h2>From our sites</h2><p className="lead">Real photos of Team Edlick at work in and around Cape Town.</p></div>
          <div className="projects three">{projects.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
          <p className="more"><Link className="btn line" href="/projects">See all projects</Link></p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head"><h2>How a project runs</h2></div>
          <ol className="steps">{process.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}</ol>
        </div>
      </section>

      <section className="band stone">
        <div className="wrap split r start">
          <h2>Why choose Team Edlick</h2>
          <div className="reasons">
            <div><h3>One team to talk to</h3><p>Building, plumbing, waterproofing, tiling and painting are planned together, not passed around.</p></div>
            <div><h3>Quotes you can compare</h3><p>The work, the assumptions and the exclusions are written down, so you know what you are paying for.</p></div>
            <div><h3>Checks before covering up</h3><p>Pipes, membranes and surfaces are looked at while they can still be seen.</p></div>
            <div><h3>Changes agreed first</h3><p>If something hidden turns up, we discuss it with you in writing before the work changes.</p></div>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="band">
          <div className="wrap">
            <div className="head"><h2>What our clients say</h2></div>
            <div className="projects three">{testimonials.map((t) => <blockquote key={t.id} className="note"><p>{t.quote}</p><footer className="muted" style={{ marginTop: 14 }}>{t.byline}</footer></blockquote>)}</div>
          </div>
        </section>
      )}

      <section className="band">
        <div className="wrap split">
          <div><h2>Read our reviews on Google</h2></div>
          <div className="flow">
            <p className="lead">Our clients leave their reviews on our Google Business Profile, where you can read them in full.</p>
            <div className="btns"><a className="btn" href={reviewsUrl} target="_blank" rel="noopener noreferrer">Read our Google reviews</a><a className="btn line" href={writeReviewUrl} target="_blank" rel="noopener noreferrer">Leave a review</a></div>
          </div>
        </div>
      </section>

      <section className="band stone">
        <div className="wrap split r start">
          <div className="flow"><h2>Before you ask for a quote</h2><p><Link href="/faq">See all questions</Link></p></div>
          <Faqs items={generalFaqs.slice(0, 5)} />
        </div>
      </section>

      <QuoteBand />
    </>
  );
}
