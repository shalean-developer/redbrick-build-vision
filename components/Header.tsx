"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { services } from "@/lib/services";
import { primaryBusinessPhone, primaryPhoneDisplay, publicPath, siteName } from "@/lib/site";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/locations", label: "Areas" },
  { href: "/blog", label: "Guides" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const here = (href: string) => (path === href || path.startsWith(`${href}/`) ? ("page" as const) : undefined);
  const close = () => { setOpen(false); setSub(false); };

  useEffect(() => {
    const away = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) close(); };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !bar.current?.querySelector("[aria-expanded=true]")) return;
      const focus = bar.current.querySelector<HTMLElement>(".menu[aria-expanded=true]") ?? bar.current.querySelector<HTMLElement>(".drop");
      close(); focus?.focus();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", key); };
  }, []);

  return (
    <header className="top" ref={bar}>
      <div className="wrap">
        <Link className="brand" href="/" onClick={close}>
          {/* The slogan is left out here because it is too small to read at this size. The footer has the full logo. */}
          <img src={publicPath("/brand/teamedlick-logo-short.svg")} width={1704} height={597} alt={`${siteName}, home`} />
        </Link>
        <nav className={`nav${open ? " on" : ""}`} id="nav" aria-label="Main">
          <ul>
            <li>
              <button className="drop" type="button" aria-expanded={sub} aria-controls="services-menu" aria-current={here("/services") ? "true" : undefined} onClick={() => setSub(!sub)}>
                Services <ChevronDown className="icon" aria-hidden />
              </button>
              <ul className={`sub${sub ? " on" : ""}`} id="services-menu">
                <li><Link href="/services" onClick={close}>All services</Link></li>
                {services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} aria-current={here(`/services/${s.slug}`)} onClick={close}>{s.name}</Link></li>)}
              </ul>
            </li>
            {links.map((l) => <li key={l.href}><Link href={l.href} aria-current={here(l.href)} onClick={close}>{l.label}</Link></li>)}
          </ul>
        </nav>
        <div className="calls">
          <a className="tel" href={`tel:${primaryBusinessPhone}`} aria-label={`Call ${primaryPhoneDisplay}`}><Phone className="icon" aria-hidden /><span>{primaryPhoneDisplay}</span></a>
          <Link className="btn small" href="/contact#quote" onClick={close}>Request a quote</Link>
          <button className="menu" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
            {open ? <X className="icon" aria-hidden /> : <Menu className="icon" aria-hidden />}Menu
          </button>
        </div>
      </div>
    </header>
  );
}
