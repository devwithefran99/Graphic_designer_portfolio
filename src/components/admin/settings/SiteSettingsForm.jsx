"use client";

import { useActionState, useState } from "react";
import { FiGlobe, FiMail, FiMapPin, FiSearch } from "react-icons/fi";
import { saveSiteSettings } from "@/app/admin/(dashboard)/settings/actions";
import {
  FormMessage,
  SubmitButton,
  hintClass,
  inputClass,
  labelClass,
} from "./ui";

export default function SiteSettingsForm({ settings }) {
  const [state, action, pending] = useActionState(saveSiteSettings, {});
  const [title, setTitle] = useState(settings.seoTitle);
  const [description, setDescription] = useState(settings.seoDescription);

  return (
    <form action={action} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="settings-contact-email" className={labelClass}>
            <span className="inline-flex items-center gap-1.5">
              <FiMail size={11} className="text-primary" />
              Contact email
            </span>
          </label>
          <input
            id="settings-contact-email"
            name="contactEmail"
            type="email"
            required
            maxLength={160}
            defaultValue={settings.contactEmail}
            placeholder="hello@example.com"
            className={inputClass}
          />
          <p className={hintClass}>
            Used by the Contact section, footer and the About card.
          </p>
        </div>

        <div>
          <label htmlFor="settings-location" className={labelClass}>
            <span className="inline-flex items-center gap-1.5">
              <FiMapPin size={11} className="text-primary" />
              Location
            </span>
          </label>
          <input
            id="settings-location"
            name="location"
            required
            maxLength={120}
            defaultValue={settings.location}
            placeholder="Chattogram, Bangladesh"
            className={inputClass}
          />
          <p className={hintClass}>
            Shown in the footer, contact card and the navigation menu.
          </p>
        </div>
      </div>

      <div className="border-t border-line pt-6">
        <div className="mb-5 flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
            <FiSearch size={15} />
          </span>
          <div>
            <h3 className="text-sm font-bold text-heading">SEO &amp; sharing</h3>
            <p className="text-xs text-paragraph/70">
              Used in the browser tab and when the site is shared.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="settings-seo-title" className={labelClass}>
              Site title
            </label>
            <input
              id="settings-seo-title"
              name="seoTitle"
              required
              maxLength={120}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Ekram — Graphic & UX/UI Designer"
              className={inputClass}
            />
            <p className={hintClass}>{title.length}/120 characters.</p>
          </div>

          <div>
            <label htmlFor="settings-seo-description" className={labelClass}>
              Site description
            </label>
            <textarea
              id="settings-seo-description"
              name="seoDescription"
              required
              rows={4}
              maxLength={320}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Portfolio of Ekram, a graphic and UX/UI designer crafting brands, interfaces and digital experiences."
              className={`${inputClass} resize-y leading-7`}
            />
            <p className={hintClass}>{description.length}/320 characters.</p>
          </div>

          <div className="rounded-2xl border border-line bg-page p-4">
            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-paragraph/60">
              <FiGlobe size={11} />
              Search preview
            </p>
            <p className="mt-2 truncate text-xs text-emerald-600 dark:text-emerald-400">
              daily-ekram.vercel.app
            </p>
            <p className="mt-0.5 truncate text-base font-semibold text-blue-700 dark:text-blue-400">
              {title || "Your site title"}
            </p>
            <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-paragraph">
              {description || "Your site description will appear here."}
            </p>
          </div>
        </div>
      </div>

      <FormMessage error={state?.error} success={state?.success} />

      <SubmitButton
        pending={pending}
        idle="Save site settings"
        busy="Saving settings…"
      />
    </form>
  );
}
