import { getDb } from "./db";

export type SiteProject = {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image: string; // thumbnail shown in the grid
  fullImage?: string; // tall image shown in the pop-up
  tools: string[];
  client?: string;
  featured?: boolean;
  published?: boolean;
  order?: number;
};

function toSiteProject(doc: any): SiteProject {
  return {
    id: String(doc._id),
    title: doc.title || "",
    category: doc.category || "",
    year: doc.year || "",
    description: doc.description || "",
    image: doc.image || "",
    fullImage: doc.fullImage || undefined,
    tools: Array.isArray(doc.tools) ? doc.tools : [],
    client: doc.client || undefined,
    featured: Boolean(doc.featured),
    published: doc.published !== false,
    order: typeof doc.order === "number" ? doc.order : 0,
  };
}

/** Public site: published projects, in the order set from the dashboard. */
export async function listPublishedProjects(): Promise<SiteProject[]> {
  try {
    const docs = await getDb()
      .collection("projects")
      .find({ published: { $ne: false } })
      .sort({ order: 1, createdAt: -1 })
      .toArray();

    return docs.map(toSiteProject);
  } catch (error) {
    console.error("Could not load projects from MongoDB.", error);
    throw error;
  }
}

/** Admin dashboard: every project, including drafts. */
export async function listAllProjects(): Promise<SiteProject[]> {
  try {
    const docs = await getDb()
      .collection("projects")
      .find({})
      .sort({ order: 1, createdAt: -1 })
      .toArray();

    return docs.map(toSiteProject);
  } catch (error) {
    console.error("Could not load projects from MongoDB.", error);
    throw error;
  }
}

export async function getProject(id: string): Promise<SiteProject | null> {
  try {
    const doc = await getDb()
      .collection<{ _id: string }>("projects")
      .findOne({ _id: id });

    return doc ? toSiteProject(doc) : null;
  } catch (error) {
    console.error("Could not load project from MongoDB.", error);
    throw error;
  }
}