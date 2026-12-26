/**
 * Adds the original resume entries to MongoDB, only when none exist yet.
 *
 * Usage: npm run db:seed-resume
 */
import { randomUUID } from "node:crypto";
import { MongoClient } from "mongodb";

const experience = [
  {
    title: "Graphic & UX/UI Designer",
    org: "Wiki Tech BD",
    period: "",
    location: "Chattogram, Bangladesh",
  },
  {
    title: "Graphic Designer (Project-Based)",
    org: "Tiger Branding",
    period: "",
    location: "Amsterdam, Netherlands",
  },
  {
    title: "Junior Graphic Designer",
    org: "Marketian Agency",
    period: "2023 – 2024",
    location: "Zakir Hossen Road, Khulshi, Chattogram",
  },
];

const education = [
  {
    title: "Dakhil",
    org: "Munirul Ulom Baria Islamia Dakhil Madrash",
    period: "2020",
    location: "Rangamatia, Fatickchari, Chattogram",
  },
  {
    title: "Alim",
    org: "Jamia Millia Ahmodia Kamil Madrash",
    period: "2022",
    location: "Nazirhat, Fatickchari, Chattogram",
  },
  {
    title: "Honors",
    org: "Subhania Alia Kamil Madrassah",
    period: "Running",
    location: "Pathorghata, Kotowali, Chattogram",
  },
];

async function main() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing. Add it to .env first.");
  }

  const client = new MongoClient(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10_000,
  });

  try {
    const resume = client
      .db(process.env.MONGODB_DB || "portfolio")
      .collection("resume");

    if (await resume.findOne({})) {
      console.log("The resume already has entries. Nothing was changed.");
      return;
    }

    const now = new Date();
    const toDocs = (list, kind) =>
      list.map((entry, order) => ({
        _id: randomUUID(),
        kind,
        ...entry,
        order,
        createdAt: now,
        updatedAt: now,
      }));

    const { insertedCount } = await resume.insertMany([
      ...toDocs(experience, "experience"),
      ...toDocs(education, "education"),
    ]);

    console.log(`Added ${insertedCount} resume entries.`);
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error("Could not seed the resume:", error.message);
  process.exit(1);
});
