import Link from "next/link";
import { AdminNav } from "@/components/admin/AdminNav";
import { requireUser } from "@/lib/server/auth";
import { signOut } from "../actions";

export const dynamic = "force-dynamic";
export const metadata = { title: { default: "Dashboard", template: "%s | Dashboard" }, robots: { index: false, follow: false } };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <div className="admin">
      <header className="abar dark"><div className="wrap"><strong>Team Edlick</strong><AdminNav /><Link href="/">View website</Link><form action={signOut}><button type="submit">Sign out {user.name}</button></form></div></header>
      <main className="amain">{children}</main>
    </div>
  );
}
