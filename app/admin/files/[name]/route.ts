import { requireUser } from "@/lib/server/auth";
import { one } from "@/lib/server/db";
import { read } from "@/lib/server/files";

/** Private files. Customer uploads are always downloaded, never displayed inside the dashboard. */
export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  await requireUser();
  const { name } = await params;
  const upload = one<{ original_name: string; mime: string }>("SELECT original_name, mime FROM enquiry_files WHERE stored_name = ?", name);
  if (!upload && !one("SELECT 1 AS x FROM project_images WHERE stored_name = ?", name)) return new Response("Not found", { status: 404 });
  try {
    return new Response(new Uint8Array(await read(name)), { headers: {
      "Content-Type": upload?.mime ?? "image/webp", "Cache-Control": "private, no-store",
      "Content-Disposition": upload ? `attachment; filename*=UTF-8''${encodeURIComponent(upload.original_name)}` : "inline",
    } });
  } catch { return new Response("Not found", { status: 404 }); }
}
