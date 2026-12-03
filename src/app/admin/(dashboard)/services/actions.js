"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/session";

const services = () => getDb().collection("services");

function readService(formData) {
  const text = (key, max) =>
    String(formData.get(key) || "")
      .trim()
      .slice(0, max);

  const rawOrder = formData.get("order");
  const parsedOrder = Math.round(Number(rawOrder));
  const order =
    rawOrder === null || String(rawOrder).trim() === ""
      ? null
      : Number.isFinite(parsedOrder)
        ? Math.min(Math.max(parsedOrder, 0), 9999)
        : null;

  return {
    category: text("category", 60),
    title: text("title", 120),
    description: text("description", 600),
    href: text("href", 300),
    tags: String(formData.get("tags") || "")
      .split(",")
      .map((tag) => tag.trim().slice(0, 40))
      .filter(Boolean)
      .slice(0, 10),
    order,
  };
}

/** Returns an error message, or "" when the service is fine to save. */
function validate(service) {
  if (!service.title) return "Please add a service title.";
  if (!service.category) return "Please add a category.";

  if (
    service.href &&
    !/^(#|\/|https?:\/\/)/i.test(service.href)
  ) {
    return "Link must start with #, / or http(s)://.";
  }

  return "";
}

function refreshSite() {
  revalidatePath("/");
  revalidatePath("/admin/services");
}

async function nextOrder() {
  const last = await services()
    .find({})
    .sort({ order: -1 })
    .limit(1)
    .next();

  return (last?.order ?? -1) + 1;
}

export async function createService(previousState, formData) {
  await requireAdmin();

  const service = readService(formData);
  const error = validate(service);

  if (error) return { error };

  const now = new Date();

  await services().insertOne({
    _id: randomUUID(),
    ...service,
    order: service.order ?? (await nextOrder()),
    createdAt: now,
    updatedAt: now,
  });

  refreshSite();
  redirect("/admin/services");
}

export async function updateService(previousState, formData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");

  if (!id) return { error: "Missing service id." };

  const existing = await services().findOne({ _id: id });

  if (!existing) return { error: "This service no longer exists." };

  const service = readService(formData);
  const error = validate(service);

  if (error) return { error };

  await services().updateOne(
    { _id: id },
    {
      $set: {
        ...service,
        order: service.order ?? existing.order ?? 0,
        updatedAt: new Date(),
      },
    }
  );

  refreshSite();
  redirect("/admin/services");
}

export async function deleteService(formData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");

  if (id) {
    await services().deleteOne({ _id: id });
  }

  refreshSite();
}
