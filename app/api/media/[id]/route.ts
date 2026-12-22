import { one } from "@/lib/server/db";
import { read } from "@/lib/server/files";

/** Photos of published projects only. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const image = one<{ stored_name: string }>("SELECT i.stored_name FROM project_images i JOIN projects p ON p.id = i.project_id WHERE i.id = ? AND p.published = 1 AND p.verified = 1", Number((await params).id) || 0);
    if (!image) return new Response("Not found", { status: 404 });
    return new Response(new Uint8Array(await read(image.stored_name)), { headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=3600" } });
  } catch { return new Response("Not found", { status: 404 }); }
}
