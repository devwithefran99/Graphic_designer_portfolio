"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import {
  createResumeEntry,
  updateResumeEntry,
} from "@/app/admin/(dashboard)/resume/actions";
import {
  FormMessage,
  SubmitButton,
  hintClass,
  inputClass,
  labelClass,
} from "./settings/ui";

const KINDS = {
  experience: {
    label: "Experience",
    title: "Position",
    titlePlaceholder: "Graphic Designer",
    org: "Company",
    orgPlaceholder: "Studio name",
    period: "Period",
    periodPlaceholder: "2023 – 2024",
  },
  education: {
    label: "Education",
    title: "Degree",
    titlePlaceholder: "Honors",
    org: "Institution",
    orgPlaceholder: "University name",
    period: "Year",
    periodPlaceholder: "2022",
  },
};

export default function ResumeForm({ entry, defaultKind = "experience" }) {
  const [state, action, pending] = useActionState(
    entry ? updateResumeEntry : createResumeEntry,
    {}
  );

  // Controlled, so nothing typed is lost when the server returns an error.
  const [values, setValues] = useState({
    kind: entry?.kind ?? defaultKind,
    title: entry?.title ?? "",
    org: entry?.org ?? "",
    period: entry?.period ?? "",
    location: entry?.location ?? "",
    order: entry ? String(entry.order) : "",
  });

  const text = KINDS[values.kind];

  const field = (name) => ({
    id: `resume-${name}`,
    name,
    value: values[name],
    onChange: (event) =>
      setValues((current) => ({ ...current, [name]: event.target.value })),
    className: inputClass,
  });

  return (
    <form
      action={action}
      className="space-y-5 rounded-3xl border border-line bg-card p-5 sm:p-7"
    >
      {entry && <input type="hidden" name="id" value={entry.id} />}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="resume-kind" className={labelClass}>
            Type *
          </label>
          <select {...field("kind")}>
            {Object.entries(KINDS).map(([value, { label }]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="resume-title" className={labelClass}>
            {text.title} *
          </label>
          <input
            {...field("title")}
            required
            maxLength={120}
            placeholder={text.titlePlaceholder}
          />
        </div>

        <div>
          <label htmlFor="resume-org" className={labelClass}>
            {text.org} *
          </label>
          <input
            {...field("org")}
            required
            maxLength={160}
            placeholder={text.orgPlaceholder}
          />
        </div>

        <div>
          <label htmlFor="resume-location" className={labelClass}>
            Location
          </label>
          <input
            {...field("location")}
            maxLength={160}
            placeholder="Chattogram, Bangladesh"
          />
        </div>

        <div>
          <label htmlFor="resume-period" className={labelClass}>
            {text.period}
          </label>
          <input
            {...field("period")}
            maxLength={40}
            placeholder={text.periodPlaceholder}
          />
          <p className={hintClass}>
            Write “Present” or “Running” to show the live dot and “NOW” on the
            site.
          </p>
        </div>

        <div>
          <label htmlFor="resume-order" className={labelClass}>
            Sort order
          </label>
          <input
            {...field("order")}
            type="number"
            min="0"
            max="9999"
            step="1"
            placeholder="Auto"
          />
          <p className={hintClass}>
            Lower numbers show first. Leave empty to put it at the end.
          </p>
        </div>
      </div>

      <FormMessage error={state?.error} />

      <div className="flex flex-wrap gap-3">
        <SubmitButton
          pending={pending}
          idle={entry ? "Save changes" : "Add entry"}
          busy="Saving…"
        />
        <Link
          href="/admin/resume"
          className="rounded-xl border border-line bg-page px-5 py-3 text-sm font-semibold text-heading transition-colors hover:border-primary/40 hover:text-primary"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
