"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/session";

const resume = () => getDb().collection("resume");

function readEntry(formData) {
  const text = (key, max) =>
    String(formData.get(key) || "")
      .trim()
      .slice(0, max);

  const rawOrder = text("order", 10);
  const parsedOrder = Math.round(Number(rawOrder));

  return {
    kind: text("kind", 20),
    title: text("title", 120),
    org: text("org", 160),
    period: text("period", 40),
    location: text("location", 160),
    // null = "put it at the end"
    order:
      rawOrder && Number.isFinite(parsedOrder)
        ? Math.min(Math.max(parsedOrder, 0), 9999)
        : null,
  };
}

/** Returns an error message, or "" when the entry is fine to save. */
function validate(entry) {
  if (!["experience", "education"].includes(entry.kind)) {
    return "Please choose Experience or Education.";
  }

  if (!entry.title) return "Please add a title.";
  if (!entry.org) return "Please add the company or institution.";

  return "";
}

function refreshSite() {
  revalidatePath("/");
  revalidatePath("/admin/resume");
}

/** Experience and Education are ordered separately. */
async function nextOrder(kind) {
  const last = await resume()
    .find({ kind })
    .sort({ order: -1 })
    .limit(1)
    .next();

  return (last?.order ?? -1) + 1;
}

export async function createResumeEntry(previousState, formData) {
  await requireAdmin();

  const entry = readEntry(formData);
  const error = validate(entry);

  if (error) return { error };

  const now = new Date();

  await resume().insertOne({
    _id: randomUUID(),
    ...entry,
    order: entry.order ?? (await nextOrder(entry.kind)),
    createdAt: now,
    updatedAt: now,
  });

  refreshSite();
  redirect("/admin/resume");
}

export async function updateResumeEntry(previousState, formData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");

  if (!id) return { error: "Missing entry id." };

  const existing = await resume().findOne({ _id: id });

  if (!existing) return { error: "This entry no longer exists." };

  const entry = readEntry(formData);
  const error = validate(entry);

  if (error) return { error };

  await resume().updateOne(
    { _id: id },
    {
      $set: {
        ...entry,
        order: entry.order ?? (await nextOrder(entry.kind)),
        updatedAt: new Date(),
      },
    }
  );

  refreshSite();
  redirect("/admin/resume");
}

export async function deleteResumeEntry(formData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");

  if (id) {
    await resume().deleteOne({ _id: id });
  }

  refreshSite();
}
