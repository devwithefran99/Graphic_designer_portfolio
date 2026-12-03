"use client";

import Link from "next/link";
import { useActionState, useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FiAlertTriangle,
  FiCheck,
  FiInstagram,
  FiMaximize2,
  FiMinus,
  FiMonitor,
  FiPenTool,
  FiPlus,
  FiPrinter,
  FiRefreshCw,
  FiTrash2,
  FiUploadCloud,
  FiX,
} from "react-icons/fi";
import {
  createProject,
  updateProject,
} from "@/app/admin/(dashboard)/projects/actions";
import { CATEGORIES, CATEGORY_NAMES } from "@/lib/categories";
import {
  ACCEPT,
  MAX_MB,
  formatSize,
  useImageSlot,
} from "@/components/admin/useImageUpload";

/* ------------------------------------------------------------------ *
 *  How it works
 *  - Images upload straight from the browser to Cloudinary the moment you
 *    pick them (signed by /api/cloudinary-signature, admin only), so there
 *    is no Vercel body-size limit and "Save" is instant.
 *  - Only the resulting URLs are posted to the server action.
 * ------------------------------------------------------------------ */

const MAX_TOOLS = 12;

const inputClass =
  "w-full rounded-xl border border-line bg-page px-4 py-3 text-sm text-heading placeholder:text-paragraph/50 transition-colors focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10";

const labelClass =
  "mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-paragraph";

const categoryIcons = {
  "Social Media": FiInstagram,
  Branding: FiPenTool,
  Websites: FiMonitor,
  "Print Item": FiPrinter,
};

const toolSuggestions = [
  "Photoshop",
  "Illustrator",
  "Figma",
  "Canva",
  "After Effects",
  "InDesign",
  "Adobe XD",
  "Premiere Pro",
  "Lightroom",
  "CorelDRAW",
];


/* ------------------------------ pieces ------------------------------ */

function Section({ number, title, subtitle, children }) {
  return (
    <section className="rounded-3xl border border-line bg-card p-5 sm:p-7">
      <div className="mb-6 flex items-center gap-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-xs font-black text-primary">
          {number}
        </span>
        <div>
          <h2 className="text-base font-bold text-heading">{title}</h2>
          {subtitle && <p className="text-xs text-paragraph/70">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

function ImageDrop({ title, hint, slot, tall = false }) {
  const inputRef = useRef(null);
  const [drag, setDrag] = useState(false);
  const [dims, setDims] = useState("");

  const { state, pick, clear } = slot;
  const src = state.preview || state.url;
  const uploading = state.status === "uploading";

  const dropHandlers = {
    onDragOver: (event) => {
      event.preventDefault();
      setDrag(true);
    },
    onDragLeave: () => setDrag(false),
    onDrop: (event) => {
      event.preventDefault();
      setDrag(false);
      pick(event.dataTransfer.files?.[0]);
    },
  };

  const onLoad = (event) =>
    setDims(
      `${event.currentTarget.naturalWidth} × ${event.currentTarget.naturalHeight}px`
    );

  return (
    <div>
      <p className={labelClass}>{title}</p>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        tabIndex={-1}
        className="sr-only"
        onChange={(event) => {
          pick(event.target.files?.[0]);
          event.target.value = ""; // lets you pick the same file again
        }}
      />

      <div {...dropHandlers}>
        {!src ? (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className={`group flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-6 text-center transition-all ${
              tall ? "min-h-[260px]" : "aspect-[404/316]"
            } ${
              drag
                ? "border-primary bg-primary/10"
                : "border-line bg-page hover:border-primary/60 hover:bg-primary/5"
            }`}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl text-primary transition-transform duration-300 group-hover:-translate-y-1">
              <FiUploadCloud />
            </span>
            <span className="text-sm font-semibold text-heading">
              Drag &amp; drop or <span className="text-primary">browse</span>
            </span>
            <span className="max-w-[16rem] text-xs leading-5 text-paragraph/70">
              {hint}
            </span>
          </button>
        ) : (
          <div
            className={`overflow-hidden rounded-2xl border bg-secondary transition-colors ${
              drag ? "border-primary" : "border-line"
            }`}
          >
            <div className="relative">
              {tall ? (
                <div className="max-h-80 overflow-y-auto [scrollbar-width:thin]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt=""
                    onLoad={onLoad}
                    className="block h-auto w-full"
                  />
                </div>
              ) : (
                <div className="relative aspect-[404/316]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt=""
                    onLoad={onLoad}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </div>
              )}

              {uploading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/60 px-6 backdrop-blur-sm">
                  <span className="text-2xl font-black tabular-nums text-white">
                    {state.progress}%
                  </span>
                  <div className="h-1.5 w-full max-w-[12rem] overflow-hidden rounded-full bg-white/25">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-200"
                      style={{ width: `${state.progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-white/70">Uploading…</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-line bg-card px-3 py-2.5">
              <p className="min-w-0 truncate text-[11px] text-paragraph/70">
                {state.name ? (
                  <>
                    <span className="font-semibold text-heading">
                      {state.name}
                    </span>
                    {" · "}
                    {formatSize(state.size)}
                  </>
                ) : (
                  "Current image"
                )}
                {dims && ` · ${dims}`}
              </p>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  disabled={uploading}
                  className="flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-[11px] font-semibold text-heading transition-colors hover:border-primary hover:text-primary disabled:opacity-50"
                >
                  <FiRefreshCw size={12} /> Replace
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDims("");
                    clear();
                  }}
                  aria-label="Remove image"
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-line text-paragraph transition-colors hover:border-red-400 hover:text-red-500"
                >
                  <FiTrash2 size={13} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {state.error && (
        <p
          role="alert"
          className="mt-2 flex items-start gap-1.5 text-xs font-medium text-red-500"
        >
          <FiAlertTriangle className="mt-0.5 shrink-0" size={13} />
          {state.error}
        </p>
      )}
    </div>
  );
}

function ToolsInput({ tools, setTools }) {
  const [draft, setDraft] = useState("");

  const add = (raw) => {
    const value = raw.trim().replace(/,$/, "");

    if (!value || tools.length >= MAX_TOOLS) return;
    if (tools.some((tool) => tool.toLowerCase() === value.toLowerCase())) return;

    setTools([...tools, value]);
  };

  const onKeyDown = (event) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault(); // Enter must not submit the whole form
      add(draft);
      setDraft("");
    } else if (event.key === "Backspace" && !draft && tools.length) {
      setTools(tools.slice(0, -1));
    }
  };

  const remaining = toolSuggestions.filter(
    (suggestion) =>
      !tools.some((tool) => tool.toLowerCase() === suggestion.toLowerCase())
  );

  return (
    <div>
      <div className="flex min-h-[3.25rem] flex-wrap items-center gap-2 rounded-xl border border-line bg-page px-3 py-2.5 transition-colors focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10">
        {tools.map((tool) => (
          <span
            key={tool}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 py-1.5 pl-3 pr-2 text-xs font-semibold text-primary"
          >
            {tool}
            <button
              type="button"
              onClick={() => setTools(tools.filter((item) => item !== tool))}
              aria-label={`Remove ${tool}`}
              className="flex h-4 w-4 items-center justify-center rounded-full hover:bg-primary hover:text-on-primary"
            >
              <FiX size={11} />
            </button>
          </span>
        ))}

        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => {
            add(draft);
            setDraft("");
          }}
          placeholder={
            tools.length ? "Add another…" : "Type a tool and press Enter"
          }
          className="min-w-[8rem] flex-1 bg-transparent px-1 py-1 text-sm text-heading placeholder:text-paragraph/50 focus:outline-none"
        />
      </div>

      {remaining.length > 0 && tools.length < MAX_TOOLS && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-paragraph/60">
            Quick add
          </span>
          {remaining.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => add(suggestion)}
              className="rounded-full border border-line px-3 py-1 text-xs text-paragraph transition-colors hover:border-primary hover:text-primary"
            >
              + {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Toggle({ checked, onChange, title, text }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-line bg-page p-4 transition-colors hover:border-primary/40">
      <span>
        <span className="block text-sm font-semibold text-heading">{title}</span>
        <span className="text-xs text-paragraph/70">{text}</span>
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span className="relative h-6 w-11 shrink-0 rounded-full bg-line transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-primary peer-checked:after:translate-x-5 peer-focus-visible:ring-4 peer-focus-visible:ring-primary/20" />
    </label>
  );
}

/* what a visitor sees after clicking the thumbnail on the site */
function PopupPreview({ src, title, category, year, onClose }) {
  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && onClose();
    const previous = document.body.style.overflow;

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  const isWeb = category === "Websites";

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Pop-up preview"
        className="flex h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-heading">
              {title || "Untitled project"}
            </p>
            <p className="text-xs text-paragraph/70">
              {[category, year].filter(Boolean).join(" · ") || "Pop-up preview"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-heading transition-colors hover:border-primary hover:bg-primary hover:text-on-primary"
          >
            <FiX />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto bg-secondary p-4 sm:p-6">
          <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-line bg-card shadow-xl">
            {isWeb && (
              <div className="flex items-center gap-3 border-b border-line bg-secondary px-4 py-2.5">
                <span className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                </span>
                <span className="mx-auto rounded-md bg-card px-3 py-1 text-[11px] text-paragraph/70">
                  preview
                </span>
                <span className="w-10" />
              </div>
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={title || ""} className="block h-auto w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- form ------------------------------- */

export default function ProjectForm({ project }) {
  const isEditing = Boolean(project);

  const [formState, formAction, pending] = useActionState(
    isEditing ? updateProject : createProject,
    {}
  );

  const [title, setTitle] = useState(project?.title || "");
  const [category, setCategory] = useState(
    CATEGORY_NAMES.includes(project?.category) ? project.category : ""
  );
  const [year, setYear] = useState(
    () => project?.year || String(new Date().getFullYear())
  );
  const [years] = useState(() => {
    const current = new Date().getFullYear();
    return [current, current - 1, current - 2].map(String);
  });
  const [client, setClient] = useState(project?.client || "");
  const [description, setDescription] = useState(project?.description || "");
  const [tools, setTools] = useState(project?.tools || []);
  const [order, setOrder] = useState(String(project?.order ?? 0));
  const [published, setPublished] = useState(
    project ? project.published !== false : true
  );
  const [featured, setFeatured] = useState(Boolean(project?.featured));
  const [showPopup, setShowPopup] = useState(false);

  const thumb = useImageSlot(project?.image || "");
  const full = useImageSlot(project?.fullImage || "");

  // An older project may still have a category that is no longer offered.
  const oldCategory =
    project?.category && !CATEGORY_NAMES.includes(project.category)
      ? project.category
      : "";

  const thumbSrc = thumb.state.preview || thumb.state.url;
  const fullSrc = full.state.preview || full.state.url;
  const uploading =
    thumb.state.status === "uploading" || full.state.status === "uploading";

  const checklist = [
    { label: "Title", ok: title.trim().length > 0 },
    { label: "Category", ok: Boolean(category) },
    { label: "Thumbnail", ok: Boolean(thumb.state.url) },
  ];
  const ready = checklist.every((item) => item.ok) && !uploading;

  const closePopup = useCallback(() => setShowPopup(false), []);
  const stepOrder = (amount) =>
    setOrder(String(Math.max(0, Number(order || 0) + amount)));

  return (
    <form
      action={formAction}
      className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start"
    >
      {isEditing && <input type="hidden" name="id" value={project.id} />}
      <input type="hidden" name="category" value={category} />
      <input type="hidden" name="image" value={thumb.state.url} />
      <input type="hidden" name="fullImage" value={full.state.url} />
      <input type="hidden" name="tools" value={tools.join(", ")} />
      <input type="hidden" name="published" value={published ? "1" : "0"} />
      <input type="hidden" name="featured" value={featured ? "1" : "0"} />

      <div className="space-y-6">
        {/* ---------- 01 details ---------- */}
        <Section
          number="01"
          title="Project details"
          subtitle="The basics people see first."
        >
          <div className="space-y-6">
            <div>
              <label htmlFor="title" className={labelClass}>
                Title *
              </label>
              <input
                id="title"
                name="title"
                required
                maxLength={120}
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Taste of Tradition"
                className={`${inputClass} py-3.5 text-base font-semibold`}
              />
            </div>

            <div>
              <p className={labelClass}>Category *</p>

              {oldCategory && (
                <p className="mb-3 flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2.5 text-xs text-amber-600 dark:text-amber-400">
                  <FiAlertTriangle className="mt-0.5 shrink-0" size={14} />
                  This project used the old category &ldquo;{oldCategory}
                  &rdquo;. Please pick one of the four below.
                </p>
              )}

              <div
                role="radiogroup"
                aria-label="Category"
                className="grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {CATEGORIES.map(({ name, hint }) => {
                  const Icon = categoryIcons[name];
                  const selected = category === name;

                  return (
                    <label key={name} className="relative cursor-pointer">
                      <input
                        type="radio"
                        value={name}
                        checked={selected}
                        onChange={() => setCategory(name)}
                        className="peer sr-only"
                      />
                      <span
                        className={`relative flex h-full flex-col gap-3 rounded-2xl border p-4 transition-all duration-300 peer-focus-visible:ring-4 peer-focus-visible:ring-primary/20 ${
                          selected
                            ? "border-transparent bg-primary/5"
                            : "border-line bg-page hover:-translate-y-0.5 hover:border-primary/40"
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="category-ring"
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-2xl border-2 border-primary shadow-lg shadow-primary/15"
                          />
                        )}

                        <span
                          className={`relative flex h-10 w-10 items-center justify-center rounded-xl text-lg transition-colors ${
                            selected
                              ? "bg-primary text-on-primary"
                              : "bg-primary/10 text-primary"
                          }`}
                        >
                          {Icon && <Icon />}
                        </span>

                        <span className="relative">
                          <span className="block text-sm font-bold text-heading">
                            {name}
                          </span>
                          <span className="mt-0.5 block text-[11px] leading-4 text-paragraph/70">
                            {hint}
                          </span>
                        </span>

                        {selected && (
                          <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-on-primary">
                            <FiCheck size={12} />
                          </span>
                        )}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="year" className={labelClass}>
                  Year
                </label>
                <input
                  id="year"
                  name="year"
                  maxLength={12}
                  value={year}
                  onChange={(event) => setYear(event.target.value)}
                  placeholder="2026"
                  className={inputClass}
                />
                <div className="mt-2.5 flex gap-2">
                  {years.map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setYear(value)}
                      className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                        year === value
                          ? "border-primary bg-primary text-on-primary"
                          : "border-line text-paragraph hover:border-primary hover:text-primary"
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="client" className={labelClass}>
                  Client{" "}
                  <span className="font-medium normal-case tracking-normal">
                    (optional)
                  </span>
                </label>
                <input
                  id="client"
                  name="client"
                  maxLength={120}
                  value={client}
                  onChange={(event) => setClient(event.target.value)}
                  placeholder="Client name"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="description"
                  className="text-[10px] font-bold uppercase tracking-[0.18em] text-paragraph"
                >
                  Description
                </label>
                <span className="text-[11px] tabular-nums text-paragraph/50">
                  {description.length}/600
                </span>
              </div>
              <textarea
                id="description"
                name="description"
                rows={4}
                maxLength={600}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="A short summary of the project…"
                className={inputClass}
              />
            </div>
          </div>
        </Section>

        {/* ---------- 02 images ---------- */}
        <Section
          number="02"
          title="Images"
          subtitle="Choose files straight from your computer."
        >
          <div className="grid gap-6 sm:grid-cols-[300px_minmax(0,1fr)]">
            <ImageDrop
              title="Thumbnail *"
              hint={`Shown in the grid. Landscape works best (like a Behance cover, about 1212 × 948 px). JPG, PNG or WEBP, up to ${MAX_MB} MB.`}
              slot={thumb}
            />

            <ImageDrop
              tall
              title="Large image (opens in the pop-up)"
              hint={`One tall image with all the work in it. Any height is fine, visitors scroll through it. Up to ${MAX_MB} MB. Optional: the thumbnail is shown if you skip it.`}
              slot={full}
            />
          </div>
        </Section>

        {/* ---------- 03 tools ---------- */}
        <Section number="03" title="Tools" subtitle="What you used to make it.">
          <ToolsInput tools={tools} setTools={setTools} />
        </Section>

        {/* ---------- 04 settings ---------- */}
        <Section
          number="04"
          title="Display settings"
          subtitle="Order and visibility on your portfolio."
        >
          <div className="grid gap-5 sm:grid-cols-[auto_1fr]">
            <div>
              <label htmlFor="order" className={labelClass}>
                Sort order
              </label>
              <div className="inline-flex items-center rounded-xl border border-line bg-page">
                <button
                  type="button"
                  onClick={() => stepOrder(-1)}
                  aria-label="Decrease order"
                  className="flex h-12 w-12 items-center justify-center text-paragraph transition-colors hover:text-primary"
                >
                  <FiMinus />
                </button>
                <input
                  id="order"
                  name="order"
                  type="number"
                  min={0}
                  value={order}
                  onChange={(event) => setOrder(event.target.value)}
                  className="h-12 w-16 bg-transparent text-center text-sm font-bold text-heading focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <button
                  type="button"
                  onClick={() => stepOrder(1)}
                  aria-label="Increase order"
                  className="flex h-12 w-12 items-center justify-center text-paragraph transition-colors hover:text-primary"
                >
                  <FiPlus />
                </button>
              </div>
              <p className="mt-2 text-xs text-paragraph/70">
                Lower numbers show first.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Toggle
                checked={published}
                onChange={setPublished}
                title="Published"
                text="Visible on your portfolio"
              />
              <Toggle
                checked={featured}
                onChange={setFeatured}
                title="Featured"
                text="Highlight this project"
              />
            </div>
          </div>
        </Section>
      </div>

      {/* ---------- live preview + actions ---------- */}
      <aside className="space-y-5 lg:sticky lg:top-6">
        <div className="rounded-3xl border border-line bg-card p-5">
          <p className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Live preview
          </p>

          <button
            type="button"
            disabled={!thumbSrc}
            onClick={() => setShowPopup(true)}
            className="group block w-full text-left disabled:cursor-default"
          >
            <div className="relative aspect-[404/316] overflow-hidden rounded-xl border border-line bg-secondary transition-all duration-500 group-enabled:group-hover:border-primary/50 group-enabled:group-hover:shadow-xl">
              {thumbSrc ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumbSrc}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/35 group-hover:opacity-100">
                    <span className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[11px] font-bold uppercase tracking-[2px] text-black shadow-xl">
                      <FiMaximize2 size={13} /> Open pop-up
                    </span>
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center text-paragraph/50">
                  <FiUploadCloud size={26} />
                  <span className="text-xs">Your thumbnail appears here</span>
                </div>
              )}
            </div>

            <div className="mt-4 px-1">
              <h3 className="truncate text-lg font-bold tracking-tight text-heading">
                {title || "Project title"}
              </h3>
              <p className="mt-1 flex items-center gap-2 text-xs text-paragraph/70">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {category || "Category"}
                {year && <span className="text-paragraph/40">· {year}</span>}
              </p>
            </div>
          </button>

          <p className="mt-4 text-[11px] leading-5 text-paragraph/60">
            This is how the card looks on your site. Click the thumbnail to
            test the pop-up.
          </p>
        </div>

        {/* what is still missing */}
        <ul className="flex flex-wrap gap-2">
          {checklist.map((item) => (
            <li
              key={item.label}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
                item.ok
                  ? "border-primary/30 bg-primary/10 text-primary"
                  : "border-line text-paragraph/60"
              }`}
            >
              {item.ok ? <FiCheck size={12} /> : <FiPlus size={12} />}
              {item.label}
            </li>
          ))}
        </ul>

        {formState?.error && (
          <p
            role="alert"
            className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm font-medium text-red-500"
          >
            {formState.error}
          </p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <button
            type="submit"
            disabled={!ready || pending}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-on-primary shadow-lg shadow-primary/25 transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            )}
            {uploading
              ? "Uploading image…"
              : pending
                ? "Saving…"
                : isEditing
                  ? "Save changes"
                  : "Create project"}
          </button>

          <Link
            href="/admin/projects"
            className="flex-1 rounded-xl border border-line bg-page px-5 py-3.5 text-center text-sm font-semibold text-heading transition-colors hover:border-primary/40 hover:text-primary"
          >
            Cancel
          </Link>
        </div>
      </aside>

      {showPopup && (
        <PopupPreview
          src={fullSrc || thumbSrc}
          title={title}
          category={category}
          year={year}
          onClose={closePopup}
        />
      )}
    </form>
  );
}