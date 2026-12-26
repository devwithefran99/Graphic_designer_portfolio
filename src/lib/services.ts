import { getDb } from "./db";

export type SiteService = {
  id: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
  order: number;
};

function toSiteService(doc: any): SiteService {
  return {
    id: String(doc._id),
    category: doc.category || "",
    title: doc.title || "",
    description: doc.description || "",
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    href: doc.href || "",
    order: typeof doc.order === "number" ? doc.order : 0,
  };
}

/** Public site + dashboard: services in the order set from the dashboard. */
export async function listServices(): Promise<SiteService[]> {
  try {
    const docs = await getDb()
      .collection("services")
      .find({})
      .sort({ order: 1, createdAt: 1 })
      .toArray();

    return docs.map(toSiteService);
  } catch (error) {
    console.error("Could not load services from MongoDB.", error);
    throw error;
  }
}

export async function getService(id: string): Promise<SiteService | null> {
  try {
    const doc = await getDb()
      .collection<{ _id: string }>("services")
      .findOne({ _id: id });

    return doc ? toSiteService(doc) : null;
  } catch (error) {
    console.error("Could not load service from MongoDB.", error);
    throw error;
  }
}
