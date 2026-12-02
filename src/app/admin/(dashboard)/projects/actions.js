"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { projects as staticProjects } from "@/data/projects";

function readProject(formData) {
  const text = (key) => String(formData.get(key) || "").trim();

  return {
    title: text("title"),
    category: text("category"),
    year: text("year"),
    description: text("description"),
    image: text("image"),
    fullImage: text("fullImage"),
    fullImages: text("fullImages")
      .split(/[\n,]/)
      .map((item) => item.trim())
      .filter(Boolean),
    tools: text("tools")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    client: text("client"),
    link: text("link"),
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
    order: Number(formData.get("order")) || 0,
  };
}

function refreshSite() {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/projects");
}

export async function createProject(previousState, formData) {
  await requireAdmin();

  const project = readProject(formData);

  if (!project.title || !project.image) {
    return { error: "Title and thumbnail image are required." };
  }

  await getDb()
    .collection("projects")
    .insertOne({
      _id: randomUUID(),
      ...project,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

  refreshSite();
  redirect("/admin/projects");
}

export async function updateProject(previousState, formData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");
  const project = readProject(formData);

  if (!id) {
    return { error: "Missing project id." };
  }

  if (!project.title || !project.image) {
    return { error: "Title and thumbnail image are required." };
  }

  await getDb()
    .collection("projects")
    .updateOne(
      { _id: id },
      { $set: { ...project, updatedAt: new Date() } }
    );

  refreshSite();
  redirect("/admin/projects");
}

export async function deleteProject(formData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");

  if (id) {
    await getDb().collection("projects").deleteOne({ _id: id });
  }

  refreshSite();
  redirect("/admin/projects");
}

/** Copy the starter projects from src/data/projects.js into MongoDB. */
export async function importStarterProjects() {
  await requireAdmin();

  const collection = getDb().collection("projects");
  const existing = await collection.countDocuments();

  if (existing === 0) {
    const now = new Date();

    await collection.insertMany(
      staticProjects.map((project, index) => ({
        _id: randomUUID(),
        ...project,
        featured: false,
        published: true,
        order: index,
        createdAt: now,
        updatedAt: now,
      }))
    );
  }

  refreshSite();
  redirect("/admin/projects");
}
