"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { CATEGORY_NAMES } from "@/lib/categories";
import {
  destroyCloudinaryImages,
  isOwnCloudinaryUrl,
} from "@/lib/cloudinary";

const projects = () => getDb().collection("projects");

function readProject(formData) {
  const text = (key, max) =>
    String(formData.get(key) || "")
      .trim()
      .slice(0, max);

  const order = Math.round(Number(formData.get("order")));

  return {
    title: text("title", 120),
    category: text("category", 60),
    year: text("year", 12),
    client: text("client", 120),
    description: text("description", 600),
    image: text("image", 600),
    fullImage: text("fullImage", 600),
    tools: String(formData.get("tools") || "")
      .split(",")
      .map((tool) => tool.trim().slice(0, 40))
      .filter(Boolean)
      .slice(0, 12),
    published: formData.get("published") === "1",
    featured: formData.get("featured") === "1",
    order: Number.isFinite(order) ? Math.min(Math.max(order, 0), 9999) : 0,
  };
}

/** Returns an error message, or "" when the project is fine to save. */
function validate(project, existing) {
  if (!project.title) return "Please add a project title.";

  if (!CATEGORY_NAMES.includes(project.category)) {
    return "Please pick one of the categories.";
  }

  if (!project.image) return "Please upload a thumbnail image.";

  // Images must come from your own Cloudinary account (uploaded through the
  // dashboard). Images already saved on an older project are still allowed.
  const alreadySaved = new Set(
    [existing?.image, existing?.fullImage].filter(Boolean)
  );

  for (const url of [project.image, project.fullImage]) {
    if (url && !isOwnCloudinaryUrl(url) && !alreadySaved.has(url)) {
      return "Images must be uploaded from the dashboard.";
    }
  }

  return "";
}

function refreshSite() {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/projects");
}

export async function createProject(previousState, formData) {
  await requireAdmin();

  const project = readProject(formData);
  const error = validate(project);

  if (error) return { error };

  const now = new Date();

  await projects().insertOne({
    _id: randomUUID(),
    ...project,
    createdAt: now,
    updatedAt: now,
  });

  refreshSite();
  redirect("/admin/projects");
}

export async function updateProject(previousState, formData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");

  if (!id) return { error: "Missing project id." };

  const existing = await projects().findOne({ _id: id });

  if (!existing) return { error: "This project no longer exists." };

  const project = readProject(formData);
  const error = validate(project, existing);

  if (error) return { error };

  await projects().updateOne(
    { _id: id },
    { $set: { ...project, updatedAt: new Date() } }
  );

  // Free the space of any image that was replaced or removed.
  const stillUsed = new Set([project.image, project.fullImage]);

  await destroyCloudinaryImages(
    [existing.image, existing.fullImage].filter(
      (url) => url && !stillUsed.has(url)
    )
  );

  refreshSite();
  redirect("/admin/projects");
}

/** One-click Publish / Unpublish from the projects list. */
export async function setProjectPublished(formData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");
  const published = formData.get("published") === "1";

  if (id) {
    await projects().updateOne(
      { _id: id },
      { $set: { published, updatedAt: new Date() } }
    );
  }

  refreshSite();
}

export async function deleteProject(formData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");

  if (id) {
    const existing = await projects().findOne({ _id: id });

    if (existing) {
      await projects().deleteOne({ _id: id });

      // Also removes the images from Cloudinary (older projects may still
      // carry a gallery list, so clean that up too).
      await destroyCloudinaryImages([
        existing.image,
        existing.fullImage,
        ...(Array.isArray(existing.fullImages) ? existing.fullImages : []),
      ].filter(Boolean));
    }
  }

  refreshSite();
  redirect("/admin/projects");
}