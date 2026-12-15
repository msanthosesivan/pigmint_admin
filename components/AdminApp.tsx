"use client";
import { useRef, useState } from "react";
import type { Content, Message, Project } from "@/lib/content";

type Tab = "work" | "home" | "about" | "site" | "messages";
const TABS: [Tab, string][] = [["work", "Work"], ["home", "Home page"], ["about", "About page"], ["site", "Site details"], ["messages", "Messages"]];

async function upload(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: fd });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Upload failed.");
  return data.url as string;
}

function Field({ label, value, onChange, area, hint }: { label: string; value: string; onChange: (v: string) => void; area?: boolean; hint?: string }) {
  return (
    <label>{label}
      {area ? <textarea value={value} onChange={(e) => onChange(e.target.value)} /> : <input type="text" value={value} onChange={(e) => onChange(e.target.value)} />}
      {hint && <span className="hint">{hint}</span>}
    </label>
  );
}

function Media({ label, url, accept, onChange, notify, empty }: { label: string; url: string; accept: string; onChange: (v: string) => void; notify: (m: string) => void; empty: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const isVideo = /\.(mp4|webm)$/i.test(url);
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
        {url ? (isVideo ? <video src={url} muted controls /> : <img src={url} alt="" />) : empty}
      </div>
      <input ref={input} type="file" accept={accept} hidden onChange={pick} />
      <div className="adm-row">
        <button type="button" onClick={() => input.current?.click()} disabled={busy}>{busy ? "Uploading" : url ? "Replace " + label : "Upload " + label}</button>
        {url && <button type="button" className="del" onClick={() => onChange("")}>Remove</button>}
      </div>
    </div>
  );
}

const IMG = "image/jpeg,image/png,image/webp,image/avif,image/gif";

export default function AdminApp({ initial, initialMessages, defaultPassword, dataDir, dataFound, siteUrl }: { initial: Content; initialMessages: Message[]; defaultPassword: boolean; dataDir: string; dataFound: boolean; siteUrl: string }) {
  const [c, setC] = useState<Content>(initial);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [tab, setTab] = useState<Tab>("work");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>();

  function notify(m: string) { setToast(m); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(""), 3500); }
  function edit(fn: (d: Content) => void) { setC((prev) => { const d: Content = JSON.parse(JSON.stringify(prev)); fn(d); return d; }); setDirty(true); }
  const proj = (i: number, patch: Partial<Project>) => edit((d) => { Object.assign(d.projects[i], patch); });

  async function save() {
    setSaving(true);
    const res = await fetch("/api/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(c) });
    if (res.ok) { setC(await res.json()); setDirty(false); notify("Saved. The site is updated."); }
    else if (res.status === 401) window.location.href = "/login";
    else notify("Couldn't save. Try again.");
    setSaving(false);
  }
  async function logout() { await fetch("/api/logout", { method: "POST" }); window.location.href = "/login"; }
  async function removeMessage(id: string) {
    const res = await fetch("/api/messages?id=" + encodeURIComponent(id), { method: "DELETE" });
    if (res.ok) setMessages(await res.json());
  }
  function addProject() {
    edit((d) => { d.projects.unshift({ id: "p" + Date.now().toString(36), name: "New project", year: String(new Date().getFullYear()), industry: "", service: "make", problem: "", solution: "", image: "", art: "", featured: true }); });
  }
  function move(i: number, by: number) {
    edit((d) => { const j = i + by; if (j < 0 || j >= d.projects.length) return; const [p] = d.projects.splice(i, 1); d.projects.splice(j, 0, p); });
  }

  return (
    <>
      <header className="adm-top">
        <h1>pigmint dashboard</h1>
        <nav className="adm-tabs" aria-label="Sections">
          {TABS.map(([id, label]) => (
            <button key={id} type="button" className={tab === id ? "on" : ""} aria-pressed={tab === id} onClick={() => setTab(id)}>
              {label}{id === "messages" && messages.length ? " (" + messages.length + ")" : ""}
            </button>
          ))}
        </nav>
        <a className="btn" href={siteUrl} target="_blank" rel="noopener">View site</a>
        <button type="button" className="pri" onClick={save} disabled={!dirty || saving}>{saving ? "Saving" : dirty ? "Save changes" : "Saved"}</button>
        <button type="button" onClick={logout}>Sign out</button>
      </header>

      <main className="adm-main">
        {!dataFound && <div className="adm-card adm-warn">The website's data folder was not found at {dataDir}. Keep the pigmint-admin and pigmint-website folders side by side, or set DATA_DIR in .env.local.</div>}
        {defaultPassword && <div className="adm-card adm-warn">The dashboard is using the default password. Set ADMIN_PASSWORD in .env.local before going live.</div>}

        {tab === "work" && (
          <>
            <div className="adm-row" style={{ justifyContent: "space-between" }}>
              <h2>Projects ({c.projects.length})</h2>
              <button type="button" onClick={addProject}>Add project</button>
            </div>
            <span className="hint">Projects ticked "Show on home page" appear in Selected work on the home page. All projects appear on the Work page, in this order.</span>
            {c.projects.map((p, i) => (
              <section key={p.id} className="adm-card">
                <div className="adm-proj">
                  <Media label="image" url={p.image} accept={IMG} notify={notify} onChange={(v) => proj(i, { image: v })} empty="No image yet. A placeholder drawing is shown on the site." />
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <div className="adm-grid">
                      <Field label="Name" value={p.name} onChange={(v) => proj(i, { name: v })} />
                      <Field label="Industry" value={p.industry} onChange={(v) => proj(i, { industry: v })} hint="For example Sweets, Apparel" />
                      <Field label="Year" value={p.year} onChange={(v) => proj(i, { year: v })} />
                      <label>Service
                        <select value={p.service} onChange={(e) => proj(i, { service: e.target.value as Project["service"] })}>
                          <option value="design">Design only</option>
                          <option value="make">Design + Manufacture</option>
                        </select>
                      </label>
                    </div>
                    <div className="adm-grid">
                      <Field label="The problem" value={p.problem} onChange={(v) => proj(i, { problem: v })} />
                      <Field label="The solution" value={p.solution} onChange={(v) => proj(i, { solution: v })} />
                    </div>
                    <div className="adm-row">
                      <label className="adm-check"><input type="checkbox" checked={p.featured} onChange={(e) => proj(i, { featured: e.target.checked })} />Show on home page</label>
                      <span style={{ flex: 1 }} />
                      <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={"Move " + p.name + " up"}>Up</button>
                      <button type="button" onClick={() => move(i, 1)} disabled={i === c.projects.length - 1} aria-label={"Move " + p.name + " down"}>Down</button>
                      <button type="button" className="del" onClick={() => { if (confirm("Delete " + p.name + "?")) edit((d) => { d.projects.splice(i, 1); }); }}>Delete</button>
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </>
        )}

        {tab === "home" && (
          <>
            <section className="adm-card">
              <h2>Hero</h2>
              <Field label="Tagline" value={c.home.tagline} onChange={(v) => edit((d) => { d.home.tagline = v; })} />
              <Field label="Line beside the tagline" area value={c.home.heroLine} onChange={(v) => edit((d) => { d.home.heroLine = v; })} />
            </section>
            <section className="adm-card">
              <h2>Showreel</h2>
              <div className="adm-proj">
                <Media label="video" url={c.home.reelVideo} accept="video/mp4,video/webm" notify={notify} onChange={(v) => edit((d) => { d.home.reelVideo = v; })} empty="No video yet." />
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <Field label="Heading beside the video" value={c.home.reelHeading} onChange={(v) => edit((d) => { d.home.reelHeading = v; })} />
                  <span className="hint">MP4 or WebM, up to 150 MB. It plays muted and loops. Keep it short so the page stays fast.</span>
                </div>
              </div>
              <div className="adm-proj">
                <Media label="poster" url={c.home.reelPoster} accept={IMG} notify={notify} onChange={(v) => edit((d) => { d.home.reelPoster = v; })} empty="No poster image yet." />
                <span className="hint">The poster shows while the video loads, or on its own if there is no video.</span>
              </div>
            </section>
            <section className="adm-card">
              <h2>Why packaging</h2>
              <Field label="Paragraph" area value={c.home.manifesto} onChange={(v) => edit((d) => { d.home.manifesto = v; })} />
              <Field label="Legacy line" area value={c.home.legacyLine} onChange={(v) => edit((d) => { d.home.legacyLine = v; })} />
            </section>
            <section className="adm-card">
              <h2>Numbers</h2>
              {c.home.stats.map((s, i) => (
                <div key={i} className="adm-grid">
                  <Field label="Number" value={s.value} onChange={(v) => edit((d) => { d.home.stats[i].value = v; })} />
                  <Field label="After the number" value={s.suffix} onChange={(v) => edit((d) => { d.home.stats[i].suffix = v; })} hint="For example + or K+" />
                  <Field label="Label" value={s.label} onChange={(v) => edit((d) => { d.home.stats[i].label = v; })} />
                </div>
              ))}
            </section>
          </>
        )}

        {tab === "about" && (
          <section className="adm-card">
            <h2>About page</h2>
            <Field label="Who we are" area value={c.about.intro} onChange={(v) => edit((d) => { d.about.intro = v; })} />
            <div className="adm-proj">
              <Media label="photo" url={c.about.founderPhoto} accept={IMG} notify={notify} onChange={(v) => edit((d) => { d.about.founderPhoto = v; })} empty="No photo yet." />
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div className="adm-grid">
                  <Field label="Name" value={c.about.founderName} onChange={(v) => edit((d) => { d.about.founderName = v; })} />
                  <Field label="Role" value={c.about.founderRole} onChange={(v) => edit((d) => { d.about.founderRole = v; })} />
                </div>
                <Field label="A line or two about you" area value={c.about.founderLine} onChange={(v) => edit((d) => { d.about.founderLine = v; })} hint="Leave empty to show only the name and role." />
              </div>
            </div>
          </section>
        )}

        {tab === "site" && (
          <section className="adm-card">
            <h2>Site details</h2>
            <div className="adm-grid">
              <Field label="WhatsApp number" value={c.site.whatsapp} onChange={(v) => edit((d) => { d.site.whatsapp = v; })} hint="Country code first, digits only. Contact messages open a chat with this number." />
              <Field label="Email" value={c.site.email} onChange={(v) => edit((d) => { d.site.email = v; })} />
              <Field label="Studio location" value={c.site.location} onChange={(v) => edit((d) => { d.site.location = v; })} />
              <Field label="Instagram link" value={c.site.instagram} onChange={(v) => edit((d) => { d.site.instagram = v; })} />
              <Field label="LinkedIn link" value={c.site.linkedin} onChange={(v) => edit((d) => { d.site.linkedin = v; })} />
              <Field label="Parent company" value={c.site.parent} onChange={(v) => edit((d) => { d.site.parent = v; })} />
              <Field label="Years of experience" value={c.site.years} onChange={(v) => edit((d) => { d.site.years = v; })} />
            </div>
          </section>
        )}

        {tab === "messages" && (
          <section className="adm-card">
            <h2>Messages from the Contact page</h2>
            <span className="hint">A copy of every message a visitor packs on the Contact page. They also get sent to your WhatsApp when the visitor presses send there.</span>
            {messages.length === 0 && <p style={{ margin: 0 }}>No messages yet.</p>}
            {messages.map((m) => (
              <div key={m.id} className="adm-msg">
                <div className="adm-row" style={{ justifyContent: "space-between" }}>
                  <strong>{m.name || "No name given"}</strong>
                  <span className="hint">{new Date(m.at).toLocaleString()}</span>
                </div>
                <p>{m.message}</p>
                <div className="adm-row"><button type="button" className="del" onClick={() => removeMessage(m.id)}>Delete</button></div>
              </div>
            ))}
          </section>
        )}
      </main>
      {toast && <div className="adm-toast" role="status">{toast}</div>}
    </>
  );
}
