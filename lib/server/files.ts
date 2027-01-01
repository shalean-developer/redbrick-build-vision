import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { dataDir } from "./open-db.mjs";

export const maxFiles = 5;
export const maxFileBytes = 8 * 1024 * 1024;
const folder = () => path.join(dataDir(), "uploads");

/** Recognises a file by its contents. The name and type sent by the browser are not trusted. */
export function sniff(b: Uint8Array): { mime: string; ext: string } | undefined {
  const at = (i: number, ...bytes: number[]) => bytes.every((v, n) => b[i + n] === v);
  if (at(0, 0xff, 0xd8, 0xff)) return { mime: "image/jpeg", ext: "jpg" };
  if (at(0, 0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) return { mime: "image/png", ext: "png" };
  if (at(0, 0x52, 0x49, 0x46, 0x46) && at(8, 0x57, 0x45, 0x42, 0x50)) return { mime: "image/webp", ext: "webp" };
  if (at(0, 0x25, 0x50, 0x44, 0x46, 0x2d)) return { mime: "application/pdf", ext: "pdf" };
}

export async function save(bytes: Uint8Array, ext: string) {
  await mkdir(folder(), { recursive: true, mode: 0o700 });
  const name = `${randomUUID()}.${ext}`;
  await writeFile(path.join(folder(), name), bytes, { mode: 0o600 });
  return name;
}
/** Only names that `save` could have made are accepted, so a path can never leave the folder. */
const safe = (name: string) => {
  if (!/^[0-9a-f-]{36}\.(jpg|png|webp|pdf)$/.test(name)) throw new Error("Unexpected file name");
  return path.join(folder(), name);
};
export const read = (name: string) => readFile(safe(name));
export const remove = (names: string[]) => Promise.all(names.map((n) => rm(safe(n), { force: true })));
