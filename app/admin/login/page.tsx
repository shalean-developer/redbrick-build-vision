import { redirect } from "next/navigation";
import { ActionForm } from "@/components/admin/ActionForm";
import { currentUser } from "@/lib/server/auth";
import { siteName } from "@/lib/site";
import { signIn } from "../actions";

export const metadata = { title: "Staff sign-in", robots: { index: false, follow: false } };
export default async function LoginPage() {
  if (await currentUser()) redirect("/admin");
  return (
    <main className="admin band"><div style={{ maxWidth: 440, margin: "auto" }} className="flow">
      <h1 style={{ fontSize: "2rem" }}>Staff sign-in</h1><p className="muted">{siteName}</p>
      <ActionForm action={signIn} label="Sign in" busy="Signing in…" className="form" buttonClass="btn">
        <div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="username" required /></div>
        <div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required /></div>
      </ActionForm>
    </div></main>
  );
}
