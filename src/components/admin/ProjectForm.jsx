"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createProject, updateProject } from "@/app/admin/(dashboard)/projects/actions";

const inputClass =
  "w-full rounded-xl border border-line bg-page px-4 py-3 text-sm text-heading placeholder:text-paragraph/50 transition-colors focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10";

const labelClass =
  "mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-paragraph";

export default function ProjectForm({ project }) {
  const isEditing = Boolean(project);
  const [state, formAction, pending] = useActionState(
    isEditing ? updateProject : createProject,
    {}
  );

  return (
    <form action={formAction} className="space-y-6">
      {isEditing && <input type="hidden" name="id" value={project.id} />}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="title" className={labelClass}>
            Title *
          </label>
          <input
            id="title"
            name="title"
            required
            defaultValue={project?.title || ""}
            placeholder="Taste of Tradition"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="category" className={labelClass}>
            Category
          </label>
          <input
            id="category"
            name="category"
            defaultValue={project?.category || ""}
            placeholder="Branding"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="year" className={labelClass}>
            Year
          </label>
          <input
            id="year"
            name="year"
            defaultValue={project?.year || ""}
            placeholder="2026"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="client" className={labelClass}>
            Client
          </label>
          <input
            id="client"
            name="client"
            defaultValue={project?.client || ""}
            placeholder="Client name (optional)"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="link" className={labelClass}>
            Project link
          </label>
          <input
            id="link"
            name="link"
            type="url"
            defaultValue={project?.link || ""}
            placeholder="https://… (optional)"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="description" className={labelClass}>
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            defaultValue={project?.description || ""}
            placeholder="A short summary of the project…"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="image" className={labelClass}>
            Thumbnail image *
          </label>
          <input
            id="image"
            name="image"
            required
            defaultValue={project?.image || ""}
            placeholder="/projects/branding-01.jpg or https://…"
            className={inputClass}
          />
          <p className="mt-2 text-xs text-paragraph/70">
            Use a path from <code>/public</code> (e.g.{" "}
            <code>/projects/branding-01.jpg</code>) or a full image URL.
          </p>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="fullImage" className={labelClass}>
            Large image (shown in the pop-up)
          </label>
          <input
            id="fullImage"
            name="fullImage"
            defaultValue={project?.fullImage || ""}
            placeholder="/projects/branding-full.jpg (optional)"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="fullImages" className={labelClass}>
            Multiple large images
          </label>
          <textarea
            id="fullImages"
            name="fullImages"
            rows={3}
            defaultValue={(project?.fullImages || []).join("\n")}
            placeholder={"One image path per line (optional)"}
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="tools" className={labelClass}>
            Tools
          </label>
          <input
            id="tools"
            name="tools"
            defaultValue={(project?.tools || []).join(", ")}
            placeholder="Photoshop, Illustrator"
            className={inputClass}
          />
          <p className="mt-2 text-xs text-paragraph/70">
            Separate each tool with a comma.
          </p>
        </div>

        <div>
          <label htmlFor="order" className={labelClass}>
            Sort order
          </label>
          <input
            id="order"
            name="order"
            type="number"
            defaultValue={project?.order ?? 0}
            className={inputClass}
          />
        </div>

        <div className="flex items-end gap-6 pb-1">
          <label className="flex items-center gap-2.5 text-sm font-semibold text-heading">
            <input
              type="checkbox"
              name="published"
              defaultChecked={project ? project.published !== false : true}
              className="h-4 w-4 accent-[var(--primary)]"
            />
            Published
          </label>

          <label className="flex items-center gap-2.5 text-sm font-semibold text-heading">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={Boolean(project?.featured)}
              className="h-4 w-4 accent-[var(--primary)]"
            />
            Featured
          </label>
        </div>
      </div>

      {state?.error && (
        <p
          role="alert"
          className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm font-medium text-red-500"
        >
          {state.error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
        <button
          type="submit"
          disabled={pending}
          className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-on-primary shadow-lg shadow-primary/25 transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
        >
          {pending ? "Saving…" : isEditing ? "Save changes" : "Create project"}
        </button>

        <Link
          href="/admin/projects"
          className="rounded-xl border border-line bg-page px-5 py-3 text-sm font-semibold text-heading transition-colors hover:border-primary/40 hover:text-primary"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
