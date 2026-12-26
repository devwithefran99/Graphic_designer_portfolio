import { getDb } from "./db";

export type SiteClient = {
  id: string;
  name: string;
  sector: string;
  logo: string;
  href: string;
  scale: number;
  /** 1 = top marquee, 2 = bottom marquee */
  row: 1 | 2;
  order: number;
};

function toSiteClient(doc: any): SiteClient {
  return {
    id: String(doc._id),
    name: doc.name || "",
    sector: doc.sector || "",
    logo: doc.logo || "",
    href: doc.href || "",
    scale: Number(doc.scale) > 0 ? Number(doc.scale) : 1,
    row: doc.row === 2 ? 2 : 1,
    order: typeof doc.order === "number" ? doc.order : 0,
  };
}

/** Public site + dashboard: every client logo, top row first. */
export async function listClients(): Promise<SiteClient[]> {
  try {
    const docs = await getDb()
      .collection("clients")
      .find({})
      .sort({ row: 1, order: 1, createdAt: 1 })
      .toArray();

    return docs.map(toSiteClient);
  } catch (error) {
    console.error("Could not load clients from MongoDB.", error);
    throw error;
  }
}
