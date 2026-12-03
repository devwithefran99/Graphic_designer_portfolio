
"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { createProject, updateProject } from "@/app/admin/(dashboard)/projects/actions";

const inputClass =
  "w-full rounded-xl border border-line bg-page px-4 py-3 text-sm text-heading outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10";

const labelClass =
  "mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-paragraph";

const categories = [
  "Web Development",
  "UI/UX Design",
  "Branding",
  "E-commerce",
  "Mobile App",
  "Digital Marketing",
  "Graphic Design",
  "Other",
];

async function uploadToCloudinary(file) {
  const signatureResponse = await fetch("/api/cloudinary-signature", {
    method: "POST",
  });

  const signatureData = await signatureResponse.json();

  if (!signatureResponse.ok) {
    throw new Error(signatureData.error || "Authentication failed.");
  }

  const data = new FormData();
  data.append("file", file);
  data.append("api_key", signatureData.apiKey);
  data.append("timestamp", signatureData.timestamp);
  data.append("folder", signatureData.folder);
  data.append("signature", signatureData.signature);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${signatureData.cloudName}/image/upload`,
    { method: "POST", body: data }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error?.message || "Image upload failed.");
  }

  return result.secure_url;
}

function ImageUploader({ label, value, onChange, multiple = false }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const images = multiple ? value : value ? [value] : [];

  async function handleFiles(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    setError("");

    const invalidFile = files.find(
      (file) => !file.type.startsWith("image/") || file.size > 10 * 1024 * 1024
    );

    if (invalidFile) {
      setError("Only images up to 10MB are allowed.");
      e.target.value = "";
      return;
    }

    setUploading(true);

    try {
      const urls = await Promise.all(files.map(uploadToCloudinary));

      if (multiple) {
        onChange([...images, ...urls]);
      } else {
        onChange(urls[0]);
      }
    } catch (err) {
      setError(err.message || "Upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function removeImage(url) {
    if (multiple) {
      onChange(images.filter((image) => image !== url));
    } else {
      onChange("");
    }
  }

  return (
    <div>
      <label className={labelClass}>{label}</label>

      <label className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-line bg-page/50 px-5 py-8 text-center transition hover:border-primary hover:bg-primary/5">
        <input
          type="file"
          accept="image/*"
          multiple={multiple}
          onChange={handleFiles}
          disabled={uploading}
          className="hidden"
        />

        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary text-2xl transition group-hover:scale-110">
          {uploading ? "↻" : "↑"}
        </div>

        <p className="text-sm font-bold text-heading">
          {uploading
            ? "Uploading images..."
            : "Click to upload or drag images here"}
        </p>

        <p className="mt-1 text-xs text-paragraph/60">
          JPG, PNG, WEBP · Maximum 10MB each
        </p>

        {uploading && (
          <div className="mt-4 h-1.5 w-40 overflow-hidden rounded-full bg-line">
            <div className="h-full w-2/3 animate-pulse rounded-full bg-primary" />
          </div>
        )}
      </label>

      {error && (
        <p className="mt-2 text-xs text-red-500">{error}</p>
      )}

      {images.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((url, index) => (
            <div
              key={url}
              className="group relative overflow-hidden rounded-xl border border-line"
            >
              <img
                src={url}
                alt="Uploaded project"
                className="h-32 w-full object-cover transition duration-300 group-hover:scale-105"
              />

              <button
                type="button"
                onClick={() => removeImage(url)}
                className="absolute right-2 top-2 rounded-lg bg-black/70 px-2.5 py-1 text-xs font-bold text-white opacity-100 transition hover:bg-red-500"
              >
                Remove
              </button>

              <span className="absolute bottom-2 left-2 rounded-md bg-black/60 px-2 py-1 text-[10px] text-white">
                Image {index + 1}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectForm({ project }) {
  const isEditing = Boolean(project);

  const [state, formAction, pending] = useActionState(
    isEditing ? updateProject : createProject,
    {}
  );

  const [thumbnail, setThumbnail] = useState(project?.image || "");
  const [fullImage, setFullImage] = useState(project?.fullImage || "");
  const [fullImages, setFullImages] = useState(project?.fullImages || []);
  const [category, setCategory] = useState(
    categories.includes(project?.category)
      ? project.category
      : project?.category
        ? "Other"
        : ""
  );
  const [customCategory, setCustomCategory] = useState(
    project?.category && !categories.includes(project.category)
      ? project.category
      : ""
  );

  const uploading =
    thumbnail === "uploading" ||
    fullImage === "uploading";

  return (
    <form action={formAction} className="space-y-8">
      {isEditing && (
        <input type="hidden" name="id" value={project.id} />
      )}

      <input type="hidden" name="image" value={thumbnail} />
      <input type="hidden" name="fullImage" value={fullImage} />
      <input
        type="hidden"
        name="fullImages"
        value={fullImages.join("\n")}
      />
      <input
        type="hidden"
        name="category"
        value={category === "Other" ? customCategory : category}
      />

      {/* Basic Information */}
      <section className="space-y-5 rounded-2xl border border-line bg-page p-5 sm:p-7">
        <div>
          <h2 className="text-lg font-bold text-heading">
            Project Information
          </h2>
          <p className="mt-1 text-xs text-paragraph">
            Add the basic details of your project.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="title" className={labelClass}>
              Project Title *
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
            <label className={labelClass}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={inputClass}
            >
              <option value="">Select category</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {category === "Other" && (
              <input
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                placeholder="Enter custom category"
                className={`${inputClass} mt-3`}
              />
            )}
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
              placeholder="Client name"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="link" className={labelClass}>
              Project Link
            </label>
            <input
              id="link"
              name="link"
              type="url"
              defaultValue={project?.link || ""}
              placeholder="https://example.com"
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
              placeholder="Describe your project..."
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* Image Upload */}
      <section className="space-y-6 rounded-2xl border border-line bg-page p-5 sm:p-7">
        <div>
          <h2 className="text-lg font-bold text-heading">
            Project Gallery
          </h2>
          <p className="mt-1 text-xs text-paragraph">
            Upload images directly from your computer.
          </p>
        </div>

        <ImageUploader
          label="Thumbnail Image *"
          value={thumbnail}
          onChange={setThumbnail}
        />

        <div className="border-t border-line pt-5">
          <ImageUploader
            label="Large Image (Popup)"
            value={fullImage}
            onChange={setFullImage}
          />
        </div>

        <div className="border-t border-line pt-5">
          <ImageUploader
            label="Multiple Project Images"
            value={fullImages}
            onChange={setFullImages}
            multiple
          />
        </div>
      </section>

      {/* Tools and Settings */}
      <section className="space-y-5 rounded-2xl border border-line bg-page p-5 sm:p-7">
        <h2 className="text-lg font-bold text-heading">
          Project Settings
        </h2>

        <div>
          <label htmlFor="tools" className={labelClass}>
            Tools & Technologies
          </label>
          <input
            id="tools"
            name="tools"
            defaultValue={(project?.tools || []).join(", ")}
            placeholder="React, Next.js, Tailwind CSS"
            className={inputClass}
          />
          <p className="mt-2 text-xs text-paragraph/60">
            Separate each tool with a comma.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="order" className={labelClass}>
              Sort Order
            </label>
            <input
              id="order"
              name="order"
              type="number"
              defaultValue={project?.order ?? 0}
              className={inputClass}
            />
          </div>

          <div className="flex flex-wrap items-end gap-5 pb-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-heading">
              <input
                type="checkbox"
                name="published"
                defaultChecked={project ? project.published !== false : true}
                className="h-4 w-4 accent-[var(--primary)]"
              />
              Published
            </label>

            <label className="flex items-center gap-2 text-sm font-semibold text-heading">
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
      </section>

      {state?.error && (
        <p role="alert" className="rounded-xl bg-red-500/10 p-4 text-sm text-red-500">
          {state.error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
        <button
          type="submit"
          disabled={pending || uploading || !thumbnail || thumbnail === "uploading" || fullImage === "uploading"}
          className="rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-on-primary shadow-lg shadow-primary/20 transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending
            ? "Saving..."
            : isEditing
              ? "Save Changes"
              : "Create Project"}
        </button>

        <Link
          href="/admin/projects"
          className="rounded-xl border border-line px-6 py-3.5 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
