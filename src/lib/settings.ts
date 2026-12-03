import { cache } from "react";
import { getDb } from "./db";

export type SiteSettings = {
  contactEmail: string;
  location: string;
  seoTitle: string;
  seoDescription: string;
};

type SettingsDoc = {
  _id: string;
  contactEmail?: string;
  location?: string;
  seoTitle?: string;
  seoDescription?: string;
};

export const DEFAULT_SETTINGS: SiteSettings = {
  contactEmail: "ekramhusain60@gmail.com",
  location: "Chattogram, Bangladesh",
  seoTitle: "Ekram — Graphic & UX/UI Designer",
  seoDescription:
    "Portfolio of Ekram, a graphic and UX/UI designer crafting brands, interfaces and digital experiences.",
};

function clean(value: unknown, fallback: string) {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

/**
 * Site-wide settings saved from the dashboard. Falls back to the original
 * hardcoded values when the document is missing (or MongoDB is unreachable),
 * so the public site never breaks.
 */
export const getSettings = cache(async (): Promise<SiteSettings> => {
  try {
    const doc = await getDb()
      .collection<SettingsDoc>("settings")
      .findOne({ _id: "site" });

    if (!doc) return DEFAULT_SETTINGS;

    return {
      contactEmail: clean(doc.contactEmail, DEFAULT_SETTINGS.contactEmail),
      location: clean(doc.location, DEFAULT_SETTINGS.location),
      seoTitle: clean(doc.seoTitle, DEFAULT_SETTINGS.seoTitle),
      seoDescription: clean(
        doc.seoDescription,
        DEFAULT_SETTINGS.seoDescription
      ),
    };
  } catch (error) {
    console.error("Could not load site settings from MongoDB.", error);
    return DEFAULT_SETTINGS;
  }
});
