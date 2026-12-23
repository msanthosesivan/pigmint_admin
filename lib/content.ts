// File-based content store, shared with the pigmint-website project.
// Everything the dashboard edits lives in data/content.json,
// contact messages in data/messages.json, uploads in data/uploads.
// TODO: swap these read/write functions for a database when one is chosen.
import { promises as fs } from "fs";
import path from "path";
import { MAKE_DEFAULTS, normaliseMake, type Make } from "./make";

export type Project = {
  id: string; name: string; year: string; industry: string;
  service: "design" | "make"; problem: string; solution: string;
  image: string; art: string; featured: boolean;
};
export type Stat = { value: string; suffix: string; label: string };
export type Content = {
  site: { email: string; whatsapp: string; location: string; instagram: string; linkedin: string; parent: string; years: string };
  home: { tagline: string; heroLine: string; reelHeading: string; reelVideo: string; reelPoster: string; manifesto: string; legacyLine: string; stats: Stat[] };
  about: { intro: string; founderName: string; founderRole: string; founderLine: string; founderPhoto: string };
  make: Make;
  projects: Project[];
};
export type Message = { id: string; name: string; message: string; at: string };

// By default the dashboard edits the data folder of the website project sitting next to it.
// Set DATA_DIR in .env.local if the website lives somewhere else.
export const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.resolve(process.cwd(), "..", "pigmint-website", "data");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");
const CONTENT_FILE = path.join(DATA_DIR, "content.json");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

const P = (id: string, name: string, year: string, industry: string, service: "design" | "make", problem: string, solution: string, art: string, featured: boolean): Project =>
  ({ id, name, year, industry, service, problem, solution, image: "", art, featured });

export const DEFAULTS: Content = {
  site: { email: "santhose@pigmint.in", whatsapp: "919080480025", location: "", instagram: "", linkedin: "", parent: "Jothi Calendar", years: "30" },
  home: {
    tagline: "Packaging, solved by design.",
    heroLine: "We find what's wrong with your pack, then fix it. On screen and on the shelf.",
    reelHeading: "See how a pack gets solved.",
    reelVideo: "", reelPoster: "",
    manifesto: "Most packaging fails quietly. It crushes in transit, hides on the shelf, or costs more than it should. We start with the problem, not the artwork.",
    legacyLine: "pigmint is a unit of Jothi Calendar. New studio, 30+ years of experience behind it.",
    stats: [
      { value: "30", suffix: "+", label: "Years of experience, through Jothi Calendar" },
      { value: "100", suffix: "+", label: "Projects shipped (placeholder)" },
      { value: "500", suffix: "K+", label: "Units manufactured (placeholder)" },
    ],
  },
  about: {
    intro: "pigmint solves packaging problems. We find what's wrong with your pack, then fix it. On screen and on the shelf.",
    founderName: "Santhose Sivan", founderRole: "Founder", founderLine: "", founderPhoto: "",
  },
  make: MAKE_DEFAULTS,
  projects: [
    P("thinai", "Thinai & Co.", "2026", "Bakery", "make", "Bags that crushed the bake", "Gable carry box with a die-cut handle", "gable", true),
    P("kaapi", "Kaapi Kadai", "2026", "Beverage", "design", "Lost on the shelf", "Filter coffee sleeve pack with a window", "sleeve", true),
    P("mittai", "Mittai", "2025", "Sweets", "make", "Costly to ship assembled", "Festive gift box that ships flat", "giftbox", true),
    P("tiffin", "Tiffin Lab", "2025", "Food delivery", "design", "Curry on the back seat", "Meal box with a locking lid", "mealbox", false),
    P("nool", "Nool", "2025", "Apparel", "design", "Returns with no way back", "Returnable mailer with a tear strip", "mailer", true),
    P("verdant", "Verdant", "2025", "Skincare", "make", "A plastic tray inside", "Plastic-free carton with a paper insert", "carton", true),
    P("podi", "Podi & Co.", "2024", "Spices", "make", "Spills at every pour", "Spice carton with a pour spout", "spout", false),
    P("crunchwala", "Crunchwala", "2024", "Snacks", "make", "Hidden behind the shelf lip", "Shelf-ready rusk box with a view window", "rusk", true),
  ],
};

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try { return JSON.parse(await fs.readFile(file, "utf8")) as T; } catch { return fallback; }
}
async function writeJson(file: string, value: unknown) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = file + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
  await fs.rename(tmp, file);
}

const str = (v: unknown, max = 2000) => String(v ?? "").slice(0, max);

/** Coerce anything (a saved file, a dashboard request) into a complete, safe Content object. */
export function normalise(raw: any): Content {
  const d = DEFAULTS, r = raw || {};
  const pick = <T extends Record<string, any>>(def: T, src: any): T => {
    const out: any = {};
    for (const k of Object.keys(def)) out[k] = typeof def[k] === "string" ? str(src?.[k] ?? def[k]) : def[k];
    return out;
  };
  const site = pick(d.site, r.site);
  site.whatsapp = site.whatsapp.replace(/\D/g, "");
  const home = pick(d.home, r.home);
  const statsSrc = Array.isArray(r.home?.stats) ? r.home.stats : d.home.stats;
  home.stats = statsSrc.slice(0, 4).map((s: any) => ({ value: str(s?.value, 12).replace(/[^\d.]/g, "") || "0", suffix: str(s?.suffix, 6), label: str(s?.label, 120) }));
  const about = pick(d.about, r.about);
  const list = Array.isArray(r.projects) ? r.projects : d.projects;
  const projects: Project[] = list.slice(0, 100).map((p: any, i: number) => ({
    id: str(p?.id, 60) || "p" + Date.now().toString(36) + i,
    name: str(p?.name, 80), year: str(p?.year, 9), industry: str(p?.industry, 40),
    service: p?.service === "design" ? "design" : "make",
    problem: str(p?.problem, 160), solution: str(p?.solution, 160),
    image: str(p?.image, 300), art: str(p?.art, 20), featured: !!p?.featured,
  }));
  return { site, home, about, make: normaliseMake(r.make), projects };
}

export async function getContent(): Promise<Content> {
  return normalise(await readJson<any>(CONTENT_FILE, DEFAULTS));
}
export async function saveContent(raw: unknown): Promise<Content> {
  const c = normalise(raw);
  await writeJson(CONTENT_FILE, c);
  return c;
}
export async function getMessages(): Promise<Message[]> {
  return readJson<Message[]>(MESSAGES_FILE, []);
}
export async function addMessage(name: string, message: string) {
  const list = await getMessages();
  list.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: str(name, 80), message: str(message, 4000), at: new Date().toISOString() });
  await writeJson(MESSAGES_FILE, list.slice(0, 1000));
}
export async function deleteMessage(id: string) {
  await writeJson(MESSAGES_FILE, (await getMessages()).filter((m) => m.id !== id));
}
