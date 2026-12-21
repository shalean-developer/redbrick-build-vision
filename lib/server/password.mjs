import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const derive = promisify(scrypt);
const options = { N: 2 ** 16, r: 8, p: 1, maxmem: 128 * 1024 * 1024 };
export const minPasswordLength = 12;

export async function hashPassword(password) {
  const salt = randomBytes(16);
  return `${salt.toString("base64")}:${(await derive(password.normalize("NFKC"), salt, 64, options)).toString("base64")}`;
}

export async function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(":").map((part) => Buffer.from(part, "base64"));
  const actual = await derive(password.normalize("NFKC"), salt, 64, options);
  return hash.length === actual.length && timingSafeEqual(hash, actual);
}
