"use server";

import { revalidatePath } from "next/cache";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/session";

function refreshInbox() {
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}

export async function setMessageRead(formData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");
  const read = formData.get("read") === "1";

  if (id) {
    await getDb()
      .collection("messages")
      .updateOne({ _id: id }, { $set: { read, updatedAt: new Date() } });
  }

  refreshInbox();
}

export async function setMessageArchived(formData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");
  const archived = formData.get("archived") === "1";

  if (id) {
    await getDb()
      .collection("messages")
      .updateOne({ _id: id }, { $set: { archived, updatedAt: new Date() } });
  }

  refreshInbox();
}

export async function deleteMessage(formData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");

  if (id) {
    await getDb().collection("messages").deleteOne({ _id: id });
  }

  refreshInbox();
}
