import { promises as fs } from "fs";
import path from "path";
import { UPLOAD_DIR } from "@/lib/content";

export const dynamic = "force-dynamic";
const MIME: Record<string, string> = { jpg: "image/jpeg", png: "image/png", webp: "image/webp", avif: "image/avif", gif: "image/gif", mp4: "video/mp4", webm: "video/webm", mp3: "audio/mpeg", m4a: "audio/mp4" };

/** Serves dashboard uploads, with byte-range support so video plays everywhere. */
export async function GET(req: Request, { params }: { params: { name: string } }) {
  const name = params.name;
  const ext = name.split(".").pop() || "";
  if (!/^[a-z0-9][a-z0-9.-]*$/.test(name) || !MIME[ext]) return new Response("Not found", { status: 404 });
  const file = path.join(UPLOAD_DIR, name);
  let size: number;
  try { size = (await fs.stat(file)).size; } catch { return new Response("Not found", { status: 404 }); }
  const headers: Record<string, string> = { "Content-Type": MIME[ext], "Accept-Ranges": "bytes", "Cache-Control": "public, max-age=31536000, immutable" };
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") || "");
  if (range && (range[1] || range[2])) {
    let start = range[1] ? parseInt(range[1], 10) : size - parseInt(range[2], 10);
    let end = range[1] && range[2] ? parseInt(range[2], 10) : size - 1;
    start = Math.max(0, start); end = Math.min(size - 1, end);
    if (start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    const fh = await fs.open(file, "r");
    const buf = Buffer.alloc(end - start + 1);
    await fh.read(buf, 0, buf.length, start);
    await fh.close();
    return new Response(buf, { status: 206, headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(buf.length) } });
  }
  return new Response(await fs.readFile(file), { headers: { ...headers, "Content-Length": String(size) } });
}
