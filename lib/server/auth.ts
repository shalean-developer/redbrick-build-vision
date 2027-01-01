import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { audit, now, one, run } from "./db";
import { hashPassword, verifyPassword } from "./password.mjs";
import { allow, clientAddress, forget } from "./rate-limit";

export type User = { id: number; email: string; name: string; role: "admin" | "staff" };
const COOKIE = "te_session";
const HOURS = 12;
const digest = (token: string) => createHash("sha256").update(token).digest("hex");
let decoy: Promise<string> | undefined;

export async function login(email: string, password: string): Promise<string | undefined> {
  const address = clientAddress(await headers());
  const account = `login:${email.toLowerCase()}`;
  if (!allow(`login-ip:${address}`, 20, 15) || !allow(account, 6, 15)) return "Too many attempts. Wait 15 minutes and try again.";
  const user = one<User & { password_hash: string }>("SELECT * FROM users WHERE email = ? AND active = 1", email);
  // Always do the same work, so timing does not reveal which accounts exist.
  const ok = await verifyPassword(password, user?.password_hash ?? (await (decoy ??= hashPassword("decoy"))));
  if (!user || !ok) return "The email or password is not correct.";

  forget(account);
  run("DELETE FROM sessions WHERE expires_at < ?", now());
  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + HOURS * 3_600_000);
  run("INSERT INTO sessions VALUES (?, ?, ?, ?)", digest(token), user.id, now(), expires.toISOString());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", path: "/", expires,
    secure: process.env.NODE_ENV === "production" && process.env.ALLOW_HTTP_COOKIES !== "1",
  });
  audit(user.email, "signed in");
}

export const currentUser = cache(async (): Promise<User | undefined> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return;
  return one<User>(
    "SELECT u.id, u.email, u.name, u.role FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ? AND u.active = 1",
    digest(token), now(),
  );
});

/** Call at the top of every admin page, action and route. The layout alone is not a security boundary. */
export async function requireUser(role?: "admin"): Promise<User> {
  const user = await currentUser();
  if (!user) redirect("/admin/login");
  if (role && user.role !== role) redirect("/admin");
  return user;
}

export async function logout() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) run("DELETE FROM sessions WHERE token_hash = ?", digest(token));
  jar.delete(COOKIE);
}
export const endSessions = (userId: number) => run("DELETE FROM sessions WHERE user_id = ?", userId);
