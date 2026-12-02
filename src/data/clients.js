/* ------------------------------------------------------------------ *
 *  CLIENT ROSTER — ADMIN-READY
 *
 *  Every entry is driven by this list. When you wire up the admin panel,
 *  just pass the saved list to the component:
 *
 *      <WorkWith clients={savedClients} />
 *
 *  Only `name` and `logo` are required. The rest is optional:
 *
 *      {
 *        id:     "unique-id",        // falls back to the array index
 *        name:   "Client name",      // shown under the logo
 *        logo:   "/Image/file.png",  // path inside /public
 *        sector: "Real Estate",      // tiny hover caption
 *        href:   "https://...",      // makes the logo clickable
 *        scale:  1.2,                // optical size fix for padded logos
 *      }
 *
 *  `scale` exists only because some files have a lot of transparent
 *  padding around the artwork. Tune it in admin if a logo looks small.
 * ------------------------------------------------------------------ */

export const clients = [
  {
    id: "al-haramain",
    name: "Al Haramain",
    sector: "Hajj & Umrah",
    logo: "/Image/al-haramain-logo.png",
    scale: 1.9,
  },
  {
    id: "al-maarij",
    name: "Al Maarij",
    sector: "Real Estate",
    logo: "/Image/al-Maarij-logo (7).png",
    scale: 1.2,
  },
  {
    id: "chatga-agro",
    name: "Chatga Agro",
    sector: "Agriculture",
    logo: "/Image/chatga agro logo.png",
    scale: 2.4,
  },
  {
    id: "golden-hotels",
    name: "Golden Hotels",
    sector: "Hospitality",
    logo: "/Image/golden-hotel-logo.png",
    scale: 1.25,
  },
  {
    id: "herbia",
    name: "Herbia",
    sector: "Herbal Care",
    logo: "/Image/herbia logo design final.png",
    scale: 0.85,
  },
  {
    id: "kitchen-asia",
    name: "Kitchen Asia",
    sector: "Restaurant",
    logo: "/Image/kitchen-asia-logo.png",
    scale: 1.2,
  },
  {
    id: "kpdl",
    name: "KPDL",
    sector: "Construction",
    logo: "/Image/kpdl-logo.png",
    scale: 1.4,
  },
  {
    id: "ab-agro",
    name: "AB Agro Mart",
    sector: "Agriculture",
    logo: "/Image/logo-ab agro.png",
    scale: 0.7,
  },
  {
    id: "al-hera-mart",
    name: "Al-Hera Mart",
    sector: "Retail",
    logo: "/Image/logo.png",
    scale: 3.1,
  },
  {
    id: "mavon",
    name: "Mavon",
    sector: "Lifestyle",
    logo: "/Image/Mavon final logo.png",
    scale: 0.7,
  },
  {
    id: "sabaco",
    name: "Sabaco BD",
    sector: "Food & Beverage",
    logo: "/Image/sabaco-logo.png",
    scale: 1.8,
  },
  {
    id: "wecards",
    name: "WECards",
    sector: "Fintech",
    logo: "/Image/wecards-logo-png.png",
    scale: 1.1,
  },
];
