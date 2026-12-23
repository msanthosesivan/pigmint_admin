// Content of the "What we make" page: types, defaults and clean-up.
// This file is identical in pigmint-website and pigmint-admin. Change both together.

export type MakeItem = { id: string; name: string; text: string; image: string };
export type MakeCategory = {
  id: string; label: string; title: string; sub: string; text: string;
  image: string; imageAlt: string; video: string; sound: string; items: MakeItem[];
};
export type Make = {
  heroLabel: string; heroNote: string; heroTitle: string; heroIntro: string; itemsLabel: string;
  categories: MakeCategory[];
  materialsLabel: string; materials: string[];
  ctaTitle: string; ctaText: string;
};

export const MAKE_DEFAULTS: Make = {
  heroLabel: "What we make", heroNote: "Six feelings, one studio",
  heroTitle: "Six things a pack can do for your business.",
  heroIntro: "We don't sort packaging by cartons, pouches and boxes. We sort it by the job it does for you. Find the job, and the format follows.",
  itemsLabel: "What goes under it",
  categories: [
    {
      id: "pick", label: "On the shelf", title: "Pick me",
      sub: "Packs that sell themselves.",
      text: "Your pack is the hidden salesperson. It has three seconds on a crowded shelf to get picked up, and we design it to win them.",
      image: "https://images.unsplash.com/photo-1670684684445-a4504dca0bbc?auto=format&fit=crop&w=2000&q=70",
      imageAlt: "A supermarket aisle with shelves full of packaged food", video: "", sound: "",
      items: [
        { id: "pick-folding-cartons", name: "Folding cartons", text: "Biscuits, snacks, spices, cereals and ready-to-eat.", image: "https://images.unsplash.com/photo-1626253934161-08cfea22e968?auto=format&fit=crop&w=900&q=70" },
        { id: "pick-tea-boxes", name: "Tea boxes", text: "Loose leaf, tea bags and sampler packs.", image: "" },
        { id: "pick-toy-game-boxes", name: "Toy and game boxes", text: "Board games, puzzles and window boxes for toys.", image: "https://images.unsplash.com/photo-1771255217891-f113091332ab?auto=format&fit=crop&w=900&q=70" },
        { id: "pick-shoe-boxes", name: "Shoe boxes", text: "Lid-and-base and one-piece flip-top.", image: "" },
        { id: "pick-shelf-ready", name: "Shelf-ready display packs", text: "Tear-open trays that go from carton to shelf.", image: "https://images.unsplash.com/photo-1688217170693-e821c6e18d72?auto=format&fit=crop&w=900&q=70" },
        { id: "pick-paper-sleeves", name: "Paper sleeves", text: "Wraps for trays, jars, soaps and bottles.", image: "https://images.unsplash.com/photo-1755605573547-b12e19a021db?auto=format&fit=crop&w=900&q=70" },
        { id: "pick-pouches", name: "Pouches", text: "Stand-up and zipper, in paper or laminate.", image: "https://images.unsplash.com/photo-1633533446213-a438ff5f0629?auto=format&fit=crop&w=900&q=70" },
        { id: "pick-labels-stickers", name: "Labels and stickers", text: "Jar labels, seals and roll labels.", image: "https://images.unsplash.com/photo-1626320290598-03656e931a31?auto=format&fit=crop&w=900&q=70" },
      ],
    },
    {
      id: "open", label: "The unboxing", title: "Open me slowly",
      sub: "Packs that raise the price.",
      text: "The unboxing is the first experience of your product. A pack that opens well makes what's inside feel worth more, before anyone has even used it.",
      image: "https://images.unsplash.com/photo-1759420319818-1a2c8684a584?auto=format&fit=crop&w=2000&q=70",
      imageAlt: "An open gift box beside a bouquet of flowers", video: "", sound: "",
      items: [
        { id: "open-rigid-boxes", name: "Rigid boxes", text: "Lid-and-base, magnetic closure and drawer style.", image: "https://images.unsplash.com/photo-1674620213535-9b2a2553ef40?auto=format&fit=crop&w=900&q=70" },
        { id: "open-luxury-cartons", name: "Luxury cartons", text: "Foil, emboss and soft-touch finishes.", image: "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=900&q=70" },
        { id: "open-electronics-boxes", name: "Mobile, earbud and headphone boxes", text: "Snug-fit lids with paper inserts.", image: "https://images.unsplash.com/photo-1755606159507-a98b20d06578?auto=format&fit=crop&w=900&q=70" },
        { id: "open-cosmetic-perfume", name: "Cosmetic and perfume cartons", text: "Skincare, makeup and fragrance.", image: "https://images.unsplash.com/photo-1755606277170-4e89d5847e14?auto=format&fit=crop&w=900&q=70" },
        { id: "open-jewellery-boxes", name: "Jewellery boxes", text: "Rings, chains and bangle sets.", image: "" },
        { id: "open-liquor-boxes", name: "Luxury liquor boxes", text: "Single-bottle and gift-set boxes.", image: "" },
        { id: "open-paper-tubes", name: "Paper tubes", text: "Tea, perfume and bottle tubes.", image: "" },
      ],
    },
    {
      id: "day", label: "Celebration", title: "Made for the day",
      sub: "Packs that become the gift.",
      text: "On a festival, the box is handed over before the sweet is tasted. We make packs that carry the occasion and get remembered after it.",
      image: "https://images.unsplash.com/photo-1575384043001-f37f48835528?auto=format&fit=crop&w=2000&q=70",
      imageAlt: "A person holding out a wrapped gift box", video: "", sound: "",
      items: [
        { id: "day-sweet-boxes", name: "Festival sweet boxes", text: "Half-kilo, one-kilo and assorted partitions.", image: "" },
        { id: "day-diwali-cracker-boxes", name: "Diwali cracker gift boxes", text: "Family packs and gift assortments.", image: "" },
        { id: "day-hamper-boxes", name: "Festival hamper boxes", text: "Dry fruits, snacks and mixed gifts.", image: "https://images.unsplash.com/photo-1765534379403-5a052c172cff?auto=format&fit=crop&w=900&q=70" },
        { id: "day-cake-boxes", name: "Cake boxes", text: "Window, tall and pastry boxes.", image: "" },
        { id: "day-corporate-gift-boxes", name: "Corporate gift boxes", text: "Branded kits for staff and clients.", image: "https://images.unsplash.com/photo-1774451853657-a45138796465?auto=format&fit=crop&w=900&q=70" },
        { id: "day-specialty-gift-boxes", name: "Specialty gift boxes", text: "Weddings, return gifts and launches.", image: "https://images.unsplash.com/photo-1707944145479-12755f0434d8?auto=format&fit=crop&w=900&q=70" },
      ],
    },
    {
      id: "trust", label: "Confidence", title: "Trust me",
      sub: "Packs that earn trust.",
      text: "Some products are bought on confidence alone. A clean, precise pack tells your customer it is safe, genuine and made with care.",
      image: "https://images.unsplash.com/photo-1762328494330-6bed4db5e7f9?auto=format&fit=crop&w=2000&q=70",
      imageAlt: "A hand opening a carton of tablets in foil packaging", video: "", sound: "",
      items: [
        { id: "trust-pharma-cartons", name: "Pharma cartons", text: "Tablets, syrups and ointments.", image: "https://images.unsplash.com/photo-1758525732480-8df43412b54c?auto=format&fit=crop&w=900&q=70" },
        { id: "trust-dental-cartons", name: "Dental product cartons", text: "Toothpaste, brushes and clinic supplies.", image: "" },
        { id: "trust-food-grade-pouches", name: "Food-grade pouches and sachets", text: "Single-serve packs, sealed for freshness.", image: "https://images.unsplash.com/photo-1616205255812-c07c8102cc02?auto=format&fit=crop&w=900&q=70" },
      ],
    },
    {
      id: "carry", label: "Out on the street", title: "Carry me out",
      sub: "Packs that advertise for you.",
      text: "The sale doesn't end at the counter. Every bag and box that leaves your store carries your name down the street, for free.",
      image: "https://images.unsplash.com/photo-1760565031198-00e39da3d9cb?auto=format&fit=crop&w=2000&q=70",
      imageAlt: "A woman holding shopping bags", video: "", sound: "",
      items: [
        { id: "carry-paper-bags", name: "Printed paper bags", text: "Kraft and art paper, rope or flat handles.", image: "https://images.unsplash.com/photo-1633414654227-2b5ea828b3ef?auto=format&fit=crop&w=900&q=70" },
        { id: "carry-poly-bags", name: "Printed poly bags", text: "Carry bags and courier bags.", image: "" },
        { id: "carry-garment-boxes", name: "Garment boxes", text: "Shirts, sarees and gift sets.", image: "" },
        { id: "carry-paper-cups", name: "Paper cups", text: "Hot and cold, single or double wall.", image: "https://images.unsplash.com/photo-1633533452148-a9657d2c9a5f?auto=format&fit=crop&w=900&q=70" },
        { id: "carry-paper-trays", name: "Paper trays", text: "Takeaway, bakery and snack trays.", image: "" },
      ],
    },
    {
      id: "intact", label: "In transit", title: "Arrives intact",
      sub: "Packs that survive the journey.",
      text: "A damaged delivery costs you the product, the shipping and the customer. We build packs that take the knocks and still look good at the door.",
      image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=2000&q=70",
      imageAlt: "A person handing over a brown delivery box", video: "", sound: "",
      items: [
        { id: "intact-shipping-boxes", name: "Corrugated shipping boxes", text: "3-ply, 5-ply and 7-ply.", image: "https://images.unsplash.com/photo-1656543802898-41c8c46683a7?auto=format&fit=crop&w=900&q=70" },
        { id: "intact-printed-corrugated", name: "Printed corrugated boxes", text: "Your brand on the outside of every delivery.", image: "https://images.unsplash.com/photo-1577705998148-6da4f3963bc8?auto=format&fit=crop&w=900&q=70" },
        { id: "intact-heavy-duty", name: "Heavy-duty corrugated cartons", text: "For heavy, bulky or stacked loads.", image: "https://images.unsplash.com/photo-1766040923580-16ad32fae8b4?auto=format&fit=crop&w=900&q=70" },
        { id: "intact-honeycomb-wrap", name: "Honeycomb paper wrap", text: "Paper cushioning in place of bubble wrap.", image: "" },
      ],
    },
  ],
  materialsLabel: "Also supplied, as materials",
  materials: ["Laminated sheets", "Polyester film", "Printed film rolls"],
  ctaTitle: "Not sure which one you need?",
  ctaText: "Tell us what's going wrong with your pack. We'll tell you which of the six solves it.",
};

const str = (v: unknown, max: number) => String(v ?? "").slice(0, max);
/** Ids become #anchors on the page, so keep them to letters, digits and dashes, starting with a letter. */
const anchor = (v: unknown, fallback: string) => {
  const s = str(v, 60).toLowerCase().replace(/[^a-z0-9-]/g, "");
  return /^[a-z]/.test(s) ? s : fallback;
};

/** Coerce anything (a saved file, a dashboard request) into a complete, safe Make object. */
export function normaliseMake(raw: any): Make {
  const d = MAKE_DEFAULTS, r = raw || {};
  const cats: any[] = Array.isArray(r.categories) ? r.categories : d.categories;
  const materials: unknown[] = Array.isArray(r.materials) ? r.materials : d.materials;
  return {
    heroLabel: str(r.heroLabel ?? d.heroLabel, 60), heroNote: str(r.heroNote ?? d.heroNote, 80),
    heroTitle: str(r.heroTitle ?? d.heroTitle, 160), heroIntro: str(r.heroIntro ?? d.heroIntro, 600),
    itemsLabel: str(r.itemsLabel ?? d.itemsLabel, 60),
    categories: cats.slice(0, 20).map((c, i) => ({
      id: anchor(c?.id, "category-" + (i + 1)),
      label: str(c?.label, 60), title: str(c?.title, 80), sub: str(c?.sub, 120), text: str(c?.text, 600),
      image: str(c?.image, 300), imageAlt: str(c?.imageAlt, 200), video: str(c?.video, 300), sound: str(c?.sound, 300),
      items: (Array.isArray(c?.items) ? c.items : []).slice(0, 60).map((p: any, j: number) => ({
        id: anchor(p?.id, "item-" + (i + 1) + "-" + (j + 1)),
        name: str(p?.name, 80), text: str(p?.text, 200), image: str(p?.image, 300),
      })),
    })),
    materialsLabel: str(r.materialsLabel ?? d.materialsLabel, 80),
    materials: materials.map((m) => str(m, 60).trim()).filter(Boolean).slice(0, 12),
    ctaTitle: str(r.ctaTitle ?? d.ctaTitle, 160), ctaText: str(r.ctaText ?? d.ctaText, 400),
  };
}
