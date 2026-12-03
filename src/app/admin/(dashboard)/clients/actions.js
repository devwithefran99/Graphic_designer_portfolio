"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { destroyCloudinaryImages, isOwnCloudinaryUrl } from "@/lib/cloudinary";

const clients = () => getDb().collection("clients");

function readClient(formData) {
  const text = (key, max) =>
    String(formData.get(key) || "")
      .trim()
      .slice(0, max);

  const scaleValue = Number(formData.get("scale"));

  return {
    name: text("name", 80),
    sector: text("sector", 60),
    href: text("href", 300),
    logo: text("logo", 600),
    scale:
      Number.isFinite(scaleValue) && scaleValue > 0
        ? Math.min(Math.max(scaleValue, 0.2), 5)
        : 1,
    row: formData.get("row") === "2" ? 2 : 1,
  };
}

/** Returns an error message, or "" when the client is fine to save. */
function validate(client) {
  if (!client.name) return "Please add the client name.";
  if (!client.logo) return "Please upload a logo.";

  // New logos are uploaded to Cloudinary from the dashboard. The bundled
  // /Image/... files are still allowed so older logos keep working.
  if (!client.logo.startsWith("/") && !isOwnCloudinaryUrl(client.logo)) {
    return "Logos must be uploaded from the dashboard.";
  }

  if (client.href && !/^https?:\/\//i.test(client.href)) {
    return "Website link must start with http:// or https://.";
  }

  return "";
}

/** New logos go to the end of the row they were assigned to. */
async function nextOrder(row) {
  const last = await clients()
    .find({ row })
    .sort({ order: -1 })
    .limit(1)
    .next();

  return (last?.order ?? -1) + 1;
}

function refreshSite() {
  revalidatePath("/");
  revalidatePath("/admin/clients");
}

export async function createClient(previousState, formData) {
  await requireAdmin();

  const client = readClient(formData);
  const error = validate(client);

  if (error) return { error };

  const now = new Date();

  await clients().insertOne({
    _id: randomUUID(),
    ...client,
    order: await nextOrder(client.row),
    createdAt: now,
    updatedAt: now,
  });

  refreshSite();
  redirect("/admin/clients");
}

/** Move a logo between the top and bottom marquee rows. */
export async function setClientRow(formData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");
  const row = formData.get("row") === "2" ? 2 : 1;

  if (!id) return;

  await clients().updateOne(
    { _id: id },
    { $set: { row, order: await nextOrder(row), updatedAt: new Date() } }
  );

  refreshSite();
}

export async function deleteClient(formData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");

  if (!id) return;

  const existing = await clients().findOne({ _id: id });

  if (!existing) return;

  await clients().deleteOne({ _id: id });

  // Only Cloudinary uploads are removed; bundled /Image/... files are shared.
  if (existing.logo) {
    await destroyCloudinaryImages([existing.logo]);
  }

  refreshSite();
}
