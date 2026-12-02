import { getDb } from "./db";
import { projects as staticProjects } from "@/data/projects";

export type SiteProject = {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
  fullImage?: string;
  fullImages?: string[];
  tools: string[];
  client?: string;
  link?: string;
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
    fullImages: Array.isArray(doc.fullImages) ? doc.fullImages : undefined,
    tools: Array.isArray(doc.tools) ? doc.tools : [],
    client: doc.client || undefined,
    link: doc.link || undefined,
    featured: Boolean(doc.featured),
    published: doc.published !== false,
    order: typeof doc.order === "number" ? doc.order : 0,
  };
}

/**
 * Public site: published projects from MongoDB, with the static starter data
 * as a fallback while the database is empty or unreachable.
 */
export async function listPublishedProjects(): Promise<SiteProject[]> {
  try {
    const docs = await getDb()
      .collection("projects")
      .find({ published: { $ne: false } })
      .sort({ order: 1, createdAt: -1 })
      .toArray();

    if (docs.length === 0) {
      return staticProjects as unknown as SiteProject[];
    }

    return docs.map(toSiteProject);
  } catch (error) {
    console.error(
      "Could not load projects from MongoDB. Showing static fallback.",
      error
    );
    return staticProjects as unknown as SiteProject[];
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
    return [];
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
    return null;
  }
}
