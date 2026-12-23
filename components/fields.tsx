"use client";
import { useRef, useState } from "react";

export const IMG = "image/jpeg,image/png,image/webp,image/avif,image/gif";
export const VIDEO = "video/mp4,video/webm";
export const SOUND = "audio/mpeg,audio/mp4,.mp3,.m4a";

async function upload(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: fd });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Upload failed.");
  return data.url as string;
}

export function Field({ label, value, onChange, area, hint }: { label: string; value: string; onChange: (v: string) => void; area?: boolean; hint?: string }) {
  return (
    <label>{label}
      {area ? <textarea value={value} onChange={(e) => onChange(e.target.value)} /> : <input type="text" value={value} onChange={(e) => onChange(e.target.value)} />}
      {hint && <span className="hint">{hint}</span>}
    </label>
  );
}

export function Media({ label, url, accept, onChange, notify, empty }: { label: string; url: string; accept: string; onChange: (v: string) => void; notify: (m: string) => void; empty: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const isVideo = /\.(mp4|webm)$/i.test(url);
  const isSound = /\.(mp3|m4a)$/i.test(url);
  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    setBusy(true);
    try { onChange(await upload(f)); notify("Uploaded. Press Save to publish."); }
    catch (err) { notify((err as Error).message); }
    setBusy(false);
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div className="adm-thumb">
        {url ? (isVideo ? <video src={url} muted controls /> : isSound ? <audio src={url} controls /> : <img src={url} alt="" loading="lazy" />) : empty}
      </div>
      <input ref={input} type="file" accept={accept} hidden onChange={pick} />
      <div className="adm-row">
        <button type="button" onClick={() => input.current?.click()} disabled={busy}>{busy ? "Uploading" : url ? "Replace " + label : "Upload " + label}</button>
        {url && <button type="button" className="del" onClick={() => onChange("")}>Remove</button>}
      </div>
    </div>
  );
}
