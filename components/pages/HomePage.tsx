import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { whatsappQuoteUrl } from "@/lib/contact";

import ValueCard from "@/components/ValueCard";
import { ServiceAreaLinks } from "@/components/marketing/ServiceAreaLinks";
import { HomeProofSection } from "@/components/marketing/HomeProofSection";
import { HomeCoreServiceShortcuts } from "@/components/marketing/HomeCoreServiceShortcuts";
import { Button } from "@/components/ui/button";
import { assets } from "@/lib/assets";
import {
  Grid3x3,
  Wrench,
  Home,
  Construction,
  Droplets,
  PaintBucket,
  Shield,
  Award,
  Target,
  Lightbulb,
  Users,
  Pipette,
} from "lucide-react";

export default function HomePage() {
  const services = [
    { title: "Construction", description: "Building and alteration scopes for residential and commercial properties.", icon: Construction, image: assets.serviceConstruction },
    { title: "Tiling", description: "Floor, wall and wet-area tiling with substrate preparation and finishing.", icon: Grid3x3, image: assets.serviceTiling },
    { title: "Painting", description: "Interior and exterior preparation, painting and coating work.", icon: PaintBucket, image: assets.servicePainting },
    { title: "Decking & Flooring", description: "Indoor flooring and outdoor decking installation and upgrades.", icon: Home, image: assets.serviceDecking },
    { title: "Paving", description: "Driveways, walkways and outdoor paved areas with appropriate base preparation.", icon: Wrench, image: assets.servicePaving },
    { title: "Waterproofing", description: "Wet-area, balcony and roof waterproofing assessment and repair scopes.", icon: Droplets, image: assets.serviceWaterproofing },
    { title: "Renovations", description: "Coordinated renovation work across finishes, services and building trades.", icon: PaintBucket, image: assets.serviceRenovations },
    { title: "Plumbing", description: "Plumbing installation, repair and maintenance work as part of building scopes.", icon: Pipette, image: assets.servicePlumbing },
  ];

  const values = [
    { title: "Safety", description: "Plan work to protect clients, teams and occupied spaces.", icon: Shield },
    { title: "Quality", description: "Use clear scope, preparation and inspection points before handover.", icon: Award },
    { title: "Transparency", description: "Set out assumptions, exclusions and variations in writing.", icon: Target },
    { title: "Practical planning", description: "Sequence trades and materials around realistic site conditions.", icon: Lightbulb },
    { title: "Accountability", description: "Keep responsibility and next steps clear throughout the job.", icon: Users },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      <main>
      <section className="relative isolate overflow-hidden bg-secondary text-white pt-28 lg:pt-32">
        <div className="container mx-auto grid items-center gap-10 px-4 pb-16 lg:grid-cols-[1fr_0.95fr] lg:pb-24">
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]"><span className="h-1 w-10 bg-primary" /> Cape Town · Western Cape</p>
            <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.04] tracking-tight md:text-6xl xl:text-7xl">Built with care.<br/><span className="text-red-400">Finished with purpose.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">Construction, tiling and renovations in Cape Town. From the first site assessment to the finishing details, we coordinate the work around your property and project requirements.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="gap-3"><Link href="/contact">Request a quote <ArrowUpRight className="h-5 w-5"/></Link></Button>
              <Button asChild size="lg" variant="outline" className="border-white/50 bg-transparent text-white hover:bg-white hover:text-secondary"><Link href="/projects">Explore our projects</Link></Button>
            </div>
            <a href={whatsappQuoteUrl} className="mt-6 inline-block text-sm text-white/80 underline underline-offset-4">Prefer WhatsApp? Talk to our team</a>
          </div>
          <div className="relative min-h-[340px] lg:min-h-[510px]">
            <Image src={assets.serviceConstruction} alt="Team Edlick construction portfolio" fill priority sizes="(max-width: 1024px) 100vw, 48vw" className="object-cover"/>
            <div className="absolute bottom-0 left-0 bg-primary px-6 py-5 font-bold">Residential &amp; commercial<br/><span className="text-sm font-normal">Construction and improvements</span></div>
          </div>
        </div>
      </section>
      <div className="bg-primary text-white"><div className="container mx-auto grid gap-5 px-4 py-6 text-sm font-semibold md:grid-cols-3"><span>01 / Clear project scope</span><span>02 / Coordinated building trades</span><span>03 / Site-specific quotations</span></div></div>
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-10 grid gap-4 md:grid-cols-2 md:items-end">
            <div><p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">What we do</p><h2>One team.<br/>Multiple building services.</h2></div>
            <p className="max-w-lg text-muted-foreground">Explore our construction services, from structural alterations to the finishing touches. Request a quote based on your site and scope.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => <Link key={service.title} href="/services" className="group relative isolate min-h-[280px] overflow-hidden bg-secondary text-white">
              <Image src={service.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10"/>
              <span className="absolute left-4 top-4 bg-primary px-3 py-2 text-xs font-bold">{String(i+1).padStart(2,"0")}</span>
              <div className="absolute inset-x-0 bottom-0 p-5"><h3 className="flex items-center justify-between gap-2 text-xl font-bold">{service.title}<ArrowUpRight className="h-5 w-5 shrink-0"/></h3><p className="mt-2 text-sm text-white/85">{service.description}</p></div>
            </Link>)}
          </div>
          <div className="mt-8"><HomeCoreServiceShortcuts /></div>
        </div>
      </section>
      <section className="bg-muted py-16 lg:py-24"><div className="container mx-auto grid gap-10 px-4 lg:grid-cols-2 lg:items-center">
        <div className="relative min-h-[340px]"><Image src={assets.aboutTeam} alt="Team Edlick portfolio photograph" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover"/></div>
        <div><p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">About Team Edlick</p><h2 className="mb-5">A practical approach to better building.</h2><p className="mb-6 text-lg leading-relaxed text-muted-foreground">We coordinate residential and commercial building scopes across Cape Town, with clear assumptions, realistic planning and attention to preparation and finishing.</p><Button asChild size="lg"><Link href="/about">Get to know us <ArrowRight className="ml-2 h-4 w-4"/></Link></Button></div>
      </div></section>
      <HomeProofSection />
      <ServiceAreaLinks />

      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-4">How we approach the work</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Practical principles for quoting, coordination and handover.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((value) => <ValueCard key={value.title} {...value} />)}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6">Request a site-specific quote</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">Send the project location, required work, photos where available, and your preferred timing.</p>
          <Link href="/contact">
            <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-white/90">Request a Quote</Button>
          </Link>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
