"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [["/admin", "Overview"], ["/admin/enquiries", "Enquiries"], ["/admin/customers", "Customers"], ["/admin/quotations", "Quotations"], ["/admin/projects", "Projects"], ["/admin/testimonials", "Testimonials"], ["/admin/posts", "Google posts"], ["/admin/settings", "Settings"]];
export function AdminNav() {
  const path = usePathname();
  return <nav aria-label="Dashboard">{links.map(([href, label]) => <Link key={href} href={href} aria-current={(href === "/admin" ? path === href : path.startsWith(href)) ? "page" : undefined}>{label}</Link>)}</nav>;
}
