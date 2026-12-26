"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { ObjectId } from "mongodb";
import { auth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/session";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const users = () => getDb().collection("user");
const settings = () => getDb().collection("settings");

function normalizeEmail(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function text(formData, key, max) {
  return String(formData.get(key) || "")
    .trim()
    .slice(0, max);
}

function refreshSettings() {
  // The footer / metadata live in the root layout, so refresh the whole tree.
  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");
}

/**
 * Change the admin login email.
 *
 * Better Auth's `changeEmail` endpoint requires a verification-email flow
 * (none is configured here), so we verify the current password ourselves and
 * write the new address to the user document directly.
 */
export async function changeEmail(previousState, formData) {
  const session = await requireAdmin();

  const newEmail = normalizeEmail(formData.get("email"));
  const password = String(formData.get("password") || "");

  if (!EMAIL_RE.test(newEmail) || newEmail.length > 160) {
    return { error: "Please enter a valid email address." };
  }

  if (!password) {
    return { error: "Enter your current password to confirm the change." };
  }

  if (newEmail === normalizeEmail(session.user.email)) {
    return { error: "That is already your current email address." };
  }

  try {
    await auth.api.verifyPassword({
      body: { password },
      headers: await headers(),
    });
  } catch {
    return { error: "Current password is incorrect." };
  }

  try {
    // Better Auth exposes the id as a string but stores it as an ObjectId.
    const userId = new ObjectId(session.user.id);

    const taken = await users().findOne({
      email: newEmail,
      _id: { $ne: userId },
    });

    if (taken) {
      return { error: "Another account already uses this email address." };
    }

    const { matchedCount } = await users().updateOne(
      { _id: userId },
      { $set: { email: newEmail, updatedAt: new Date() } }
    );

    if (matchedCount !== 1) {
      return { error: "Could not find your account. The email was not changed." };
    }
  } catch (error) {
    console.error("Could not change the admin email.", error);
    return { error: "Could not update the email. Please try again." };
  }

  refreshSettings();

  return { success: `Email updated to ${newEmail}.` };
}

/** Change the admin password. Better Auth verifies the current one for us. */
export async function changePassword(previousState, formData) {
  await requireAdmin();

  const currentPassword = String(formData.get("currentPassword") || "");
  const newPassword = String(formData.get("newPassword") || "");
  const confirmPassword = String(formData.get("confirmPassword") || "");
  const revokeOtherSessions = formData.get("revokeOtherSessions") === "on";

  if (!currentPassword) {
    return { error: "Enter your current password." };
  }

  if (currentPassword.length > 128) {
    return { error: "Current password is incorrect." };
  }

  if (newPassword.length < 10) {
    return { error: "The new password must be at least 10 characters." };
  }

  if (newPassword.length > 128) {
    return { error: "The new password must be 128 characters or fewer." };
  }

  if (newPassword !== confirmPassword) {
    return { error: "The new passwords do not match." };
  }

  if (newPassword === currentPassword) {
    return { error: "Choose a password different from your current one." };
  }

  try {
    await auth.api.changePassword({
      body: { currentPassword, newPassword, revokeOtherSessions },
      headers: await headers(),
    });
  } catch (error) {
    console.error("Could not change the admin password.", error);
    return {
      error:
        "Could not change the password. Check that your current password is correct.",
    };
  }

  refreshSettings();

  return {
    success: revokeOtherSessions
      ? "Password changed. All other sessions were signed out."
      : "Password changed successfully.",
  };
}

/** Sign out every other browser/device that is still logged in. */
export async function signOutOtherSessions() {
  await requireAdmin();

  try {
    await auth.api.revokeOtherSessions({ headers: await headers() });
  } catch (error) {
    console.error("Could not revoke other admin sessions.", error);
    return { error: "Could not sign out the other sessions. Please try again." };
  }

  return { success: "All other sessions have been signed out." };
}

/** Save the public contact details and SEO metadata. */
export async function saveSiteSettings(previousState, formData) {
  await requireAdmin();

  const contactEmail = normalizeEmail(formData.get("contactEmail"));
  const location = text(formData, "location", 120);
  const seoTitle = text(formData, "seoTitle", 120);
  const seoDescription = text(formData, "seoDescription", 320);

  if (!EMAIL_RE.test(contactEmail) || contactEmail.length > 160) {
    return { error: "Please enter a valid contact email address." };
  }

  if (!location) {
    return { error: "Please add a location." };
  }

  if (!seoTitle) {
    return { error: "Please add a site title." };
  }

  if (!seoDescription) {
    return { error: "Please add a site description." };
  }

  try {
    const now = new Date();

    await settings().updateOne(
      { _id: "site" },
      {
        $set: { contactEmail, location, seoTitle, seoDescription, updatedAt: now },
        $setOnInsert: { createdAt: now },
      },
      { upsert: true }
    );
  } catch (error) {
    console.error("Could not save site settings.", error);
    return { error: "Could not save the settings. Please try again." };
  }

  refreshSettings();

  return { success: "Site settings saved." };
}
