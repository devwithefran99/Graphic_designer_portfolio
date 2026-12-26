import { getDb } from "./db";

export type ResumeKind = "experience" | "education";

export type ResumeEntry = {
  id: string;
  kind: ResumeKind;
  /** Job position or degree */
  title: string;
  /** Company or institution */
  org: string;
  /** "2023 – 2024", "2022", "Running"… */
  period: string;
  location: string;
  order: number;
};

function toResumeEntry(doc: any): ResumeEntry {
  return {
    id: String(doc._id),
    kind: doc.kind === "education" ? "education" : "experience",
    title: doc.title || "",
    org: doc.org || "",
    period: doc.period || "",
    location: doc.location || "",
    order: typeof doc.order === "number" ? doc.order : 0,
  };
}

/** Public site + dashboard: every entry, in the order set from the dashboard. */
export async function listResume(): Promise<ResumeEntry[]> {
  try {
    const docs = await getDb()
      .collection("resume")
      .find({})
      .sort({ order: 1, createdAt: 1 })
      .toArray();

    return docs.map(toResumeEntry);
  } catch (error) {
    console.error("Could not load the resume from MongoDB.", error);
    throw error;
  }
}

export async function getResumeEntry(id: string): Promise<ResumeEntry | null> {
  try {
    const doc = await getDb()
      .collection<{ _id: string }>("resume")
      .findOne({ _id: id });

    return doc ? toResumeEntry(doc) : null;
  } catch (error) {
    console.error("Could not load the resume entry from MongoDB.", error);
    throw error;
  }
}
