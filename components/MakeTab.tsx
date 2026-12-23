"use client";
import type { Make, MakeCategory, MakeItem } from "@/lib/make";
import { Field, IMG, Media, SOUND, VIDEO } from "./fields";

type Edit = (fn: (m: Make) => void) => void;
const newId = (prefix: string) => prefix + Date.now().toString(36);

function shift<T>(list: T[], i: number, by: number) {
  const j = i + by;
  if (j < 0 || j >= list.length) return;
  const [x] = list.splice(i, 1);
  list.splice(j, 0, x);
}

function OrderButtons({ name, i, count, onMove, onDelete }: { name: string; i: number; count: number; onMove: (by: number) => void; onDelete: () => void }) {
  const label = name || "untitled";
  return (
    <>
      <button type="button" onClick={() => onMove(-1)} disabled={i === 0} aria-label={"Move " + label + " up"}>Up</button>
      <button type="button" onClick={() => onMove(1)} disabled={i === count - 1} aria-label={"Move " + label + " down"}>Down</button>
      <button type="button" className="del" aria-label={"Delete " + label} onClick={() => { if (confirm("Delete " + label + "?")) onDelete(); }}>Delete</button>
    </>
  );
}

/** Dashboard tab for the website's "What we make" page. */
export default function MakeTab({ make, edit, notify }: { make: Make; edit: Edit; notify: (m: string) => void }) {
  const set = (patch: Partial<Make>) => edit((m) => { Object.assign(m, patch); });
  const cat = (i: number, patch: Partial<MakeCategory>) => edit((m) => { Object.assign(m.categories[i], patch); });
  const item = (i: number, j: number, patch: Partial<MakeItem>) => edit((m) => { Object.assign(m.categories[i].items[j], patch); });

  return (
    <>
      <section className="adm-card">
        <h2>Top of the page</h2>
        <div className="adm-grid">
          <Field label="Small label, left" value={make.heroLabel} onChange={(v) => set({ heroLabel: v })} />
          <Field label="Small label, right" value={make.heroNote} onChange={(v) => set({ heroNote: v })} />
        </div>
        <Field label="Heading" value={make.heroTitle} onChange={(v) => set({ heroTitle: v })} hint="If you add or delete a category, check the number in this heading." />
        <Field label="Intro" area value={make.heroIntro} onChange={(v) => set({ heroIntro: v })} />
        <Field label="Label above each list of items" value={make.itemsLabel} onChange={(v) => set({ itemsLabel: v })} />
      </section>

      <div className="adm-row" style={{ justifyContent: "space-between" }}>
        <h2>Categories ({make.categories.length})</h2>
        <button type="button" onClick={() => edit((m) => { m.categories.push({ id: newId("c"), label: "", title: "New category", sub: "", text: "", image: "", imageAlt: "", video: "", sound: "", items: [] }); })}>Add category</button>
      </div>
      <span className="hint">Open a category to change its text, images and items. The page shows them in this order.</span>

      {make.categories.map((k, i) => {
        const missing = k.items.filter((p) => !p.image).length;
        return (
          <details key={k.id} className="adm-card adm-cat">
            <summary>
              <span className="t">{k.title || "Untitled"}</span>
              <span className="hint">{k.items.length} {k.items.length === 1 ? "item" : "items"}{missing ? ", " + missing + " without an image" : ""}</span>
            </summary>
            <div className="adm-row"><OrderButtons name={k.title} i={i} count={make.categories.length} onMove={(by) => edit((m) => shift(m.categories, i, by))} onDelete={() => edit((m) => { m.categories.splice(i, 1); })} /></div>
            <div className="adm-grid">
              <Field label="Title" value={k.title} onChange={(v) => cat(i, { title: v })} />
              <Field label="Small label" value={k.label} onChange={(v) => cat(i, { label: v })} hint="For example On the shelf" />
              <Field label="Promise" value={k.sub} onChange={(v) => cat(i, { sub: v })} hint="Also shown in the list at the top of the page" />
            </div>
            <Field label="Paragraph" area value={k.text} onChange={(v) => cat(i, { text: v })} />

            <h3>Main image</h3>
            <div className="adm-proj">
              <Media label="image" url={k.image} accept={IMG} notify={notify} onChange={(v) => cat(i, { image: v, imageAlt: "" })} empty="No image yet." />
              <div className="adm-stack">
                <Field label="Describe the image" value={k.imageAlt} onChange={(v) => cat(i, { imageAlt: v })} hint="Read out to people who can't see it, and used by Google." />
                <span className="hint">Use a wide image, about 2000 pixels across. JPG, PNG, WebP, AVIF or GIF, up to 10 MB.</span>
              </div>
            </div>
            <div className="adm-grid">
              <Media label="video" url={k.video} accept={VIDEO} notify={notify} onChange={(v) => cat(i, { video: v })} empty="Optional video. It plays over the image, muted and looping." />
              <Media label="sound" url={k.sound} accept={SOUND} notify={notify} onChange={(v) => cat(i, { sound: v })} empty="Optional sound, MP3 or M4A. Adds a sound on/off button." />
            </div>

            <div className="adm-row" style={{ justifyContent: "space-between" }}>
              <h3>Items ({k.items.length})</h3>
              <button type="button" onClick={() => edit((m) => { m.categories[i].items.push({ id: newId("i"), name: "New item", text: "", image: "" }); })}>Add item</button>
            </div>
            {k.items.map((p, j) => (
              <div key={p.id} className="adm-proj adm-item">
                <Media label="image" url={p.image} accept={IMG} notify={notify} onChange={(v) => item(i, j, { image: v })} empty="No image yet." />
                <div className="adm-stack">
                  <Field label="Name" value={p.name} onChange={(v) => item(i, j, { name: v })} />
                  <Field label="Short description" value={p.text} onChange={(v) => item(i, j, { text: v })} />
                  <div className="adm-row"><OrderButtons name={p.name} i={j} count={k.items.length} onMove={(by) => edit((m) => shift(m.categories[i].items, j, by))} onDelete={() => edit((m) => { m.categories[i].items.splice(j, 1); })} /></div>
                </div>
              </div>
            ))}
          </details>
        );
      })}

      <section className="adm-card">
        <h2>Materials strip</h2>
        <Field label="Label" value={make.materialsLabel} onChange={(v) => set({ materialsLabel: v })} />
        <Field label="Materials" area value={make.materials.join("\n")} onChange={(v) => set({ materials: v.split("\n") })} hint="One per line. Leave empty to hide the strip." />
      </section>
      <section className="adm-card">
        <h2>Closing message</h2>
        <Field label="Heading" value={make.ctaTitle} onChange={(v) => set({ ctaTitle: v })} />
        <Field label="Text" area value={make.ctaText} onChange={(v) => set({ ctaText: v })} hint="The button opens the Contact page. The email comes from Site details." />
      </section>
    </>
  );
}
