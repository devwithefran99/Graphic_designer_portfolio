"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import {
  FiAlertTriangle,
  FiCheck,
  FiPlus,
  FiX,
} from "react-icons/fi";
import {
  createService,
  updateService,
} from "@/app/admin/(dashboard)/services/actions";

const inputClass =
  "w-full rounded-xl border border-line bg-page px-4 py-3 text-sm text-heading placeholder:text-paragraph/50 transition-colors focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10";

const labelClass =
  "mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-paragraph";

const CATEGORY_SUGGESTIONS = [
  "Brand & Identity",
  "Social Media Design",
  "UI/UX Design",
  "Digital Design",
  "Print Design",
  "Packaging Design",
  "Motion Design",
];

const TAG_SUGGESTIONS = [
  "Logo Design",
  "Brand Identity",
  "Visual Guidelines",
  "Social Posts",
  "Ad Creatives",
  "Campaign Design",
  "Website UI",
  "Mobile App UI",
  "Prototyping",
  "Landing Pages",
  "Web Design",
  "Creative Assets",
  "Packaging",
  "Print Collateral",
];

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

function TagsInput({ tags, setTags }) {
  const [draft, setDraft] = useState("");

  const add = (raw) => {
    const value = raw.trim().replace(/,$/, "");

    if (!value || tags.length >= 10) return;
    if (tags.some((tag) => tag.toLowerCase() === value.toLowerCase())) return;

    setTags([...tags, value]);
  };

  const onKeyDown = (event) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault(); // Enter must not submit the whole form
      add(draft);
      setDraft("");
    } else if (event.key === "Backspace" && !draft && tags.length) {
      setTags(tags.slice(0, -1));
    }
  };

  const remaining = TAG_SUGGESTIONS.filter(
    (suggestion) =>
      !tags.some((tag) => tag.toLowerCase() === suggestion.toLowerCase())
  );

  return (
    <div>
      <label htmlFor="service-tags" className={labelClass}>
        Tags
      </label>

      <div className="flex min-h-[3.25rem] flex-wrap items-center gap-2 rounded-xl border border-line bg-page px-3 py-2.5 transition-colors focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 py-1.5 pl-3 pr-2 text-xs font-semibold text-primary"
          >
            {tag}
            <button
              type="button"
              onClick={() => setTags(tags.filter((item) => item !== tag))}
              aria-label={`Remove ${tag}`}
              className="rounded p-0.5 transition-colors hover:bg-primary/15"
            >
              <FiX size={12} />
            </button>
          </span>
        ))}

        <input
          id="service-tags"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => {
            add(draft);
            setDraft("");
          }}
          placeholder={tags.length ? "Add another…" : "Type a tag and press Enter"}
          className="min-w-[10rem] flex-1 bg-transparent py-1 text-sm text-heading placeholder:text-paragraph/50 focus:outline-none"
        />
      </div>

      <p className="mt-1.5 text-[11px] text-paragraph/60">
        {tags.length}/10 tags. Press Enter or comma to add.
      </p>

      {remaining.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {remaining.slice(0, 8).map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => add(suggestion)}
              className="inline-flex items-center gap-1 rounded-lg border border-line bg-page px-2.5 py-1.5 text-[11px] font-medium text-paragraph transition-colors hover:border-primary/40 hover:text-primary"
            >
              <FiPlus size={11} />
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ServiceForm({ service }) {
  const isEditing = Boolean(service);

  const [formState, formAction, pending] = useActionState(
    isEditing ? updateService : createService,
    {}
  );

  const [category, setCategory] = useState(service?.category || "");
  const [title, setTitle] = useState(service?.title || "");
  const [description, setDescription] = useState(service?.description || "");
  const [tags, setTags] = useState(service?.tags || []);
  const [href, setHref] = useState(service?.href || "#contact");
  const [order, setOrder] = useState(
    service ? String(service.order ?? 0) : ""
  );

  const checklist = [
    { label: "Title", ok: title.trim().length > 0 },
    { label: "Category", ok: category.trim().length > 0 },
    { label: "Description", ok: description.trim().length > 0 },
  ];
  const ready = checklist.slice(0, 2).every((item) => item.ok);

  return (
    <form
      action={formAction}
      className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start"
    >
      {isEditing && <input type="hidden" name="id" value={service.id} />}
      <input type="hidden" name="tags" value={tags.join(", ")} />

      <div className="space-y-6">
        {/* ---------- 01 details ---------- */}
        <Section
          number="01"
          title="Service details"
          subtitle="Shown on the stacked cards in the Services section."
        >
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="service-category" className={labelClass}>
                  Category *
                </label>
                <input
                  id="service-category"
                  name="category"
                  required
                  maxLength={60}
                  list="service-category-options"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  placeholder="Brand & Identity"
                  className={inputClass}
                />
                <datalist id="service-category-options">
                  {CATEGORY_SUGGESTIONS.map((option) => (
                    <option key={option} value={option} />
                  ))}
                </datalist>
              </div>

              <div>
                <label htmlFor="service-title" className={labelClass}>
                  Title *
                </label>
                <input
                  id="service-title"
                  name="title"
                  required
                  maxLength={120}
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Brand Identity Design"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="service-description" className={labelClass}>
                Description
              </label>
              <textarea
                id="service-description"
                name="description"
                rows={5}
                maxLength={600}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Creating unique brand identities that communicate your business values…"
                className={`${inputClass} resize-y leading-7`}
              />
              <p className="mt-1.5 text-[11px] text-paragraph/60">
                {description.length}/600 characters.
              </p>
            </div>
          </div>
        </Section>

        {/* ---------- 02 tags + link ---------- */}
        <Section
          number="02"
          title="Tags & link"
          subtitle="The small feature list and the arrow button on the card."
        >
          <div className="space-y-5">
            <TagsInput tags={tags} setTags={setTags} />

            <div>
              <label htmlFor="service-href" className={labelClass}>
                Button link
              </label>
              <input
                id="service-href"
                name="href"
                maxLength={300}
                value={href}
                onChange={(event) => setHref(event.target.value)}
                placeholder="#contact"
                className={inputClass}
              />
              <p className="mt-1.5 text-[11px] text-paragraph/60">
                Use <code className="text-primary">#contact</code> to scroll to
                the contact form, or a full https:// URL.
              </p>
            </div>
          </div>
        </Section>
      </div>

      {/* ---------- sidebar ---------- */}
      <aside className="space-y-4 lg:sticky lg:top-6">
        <div className="rounded-3xl border border-line bg-card p-5">
          <label htmlFor="service-order" className={labelClass}>
            Sort order
          </label>
          <input
            id="service-order"
            name="order"
            type="number"
            min="0"
            max="9999"
            step="1"
            value={order}
            onChange={(event) => setOrder(event.target.value)}
            placeholder="Auto"
            className={inputClass}
          />
          <p className="mt-1.5 text-[11px] text-paragraph/60">
            Lower numbers show first. Leave empty to add at the end.
          </p>
        </div>

        <div className="rounded-3xl border border-line bg-card p-5">
          <h2 className="text-sm font-bold text-heading">Ready to save?</h2>

          <ul className="mt-4 space-y-2">
            {checklist.map((item) => (
              <li
                key={item.label}
                className={`flex items-center gap-2 text-xs font-semibold ${
                  item.ok
                    ? "border-primary/30 bg-primary/10 text-primary"
                    : "text-paragraph/60"
                } rounded-lg border px-3 py-2`}
              >
                {item.ok ? <FiCheck size={12} /> : <FiPlus size={12} />}
                {item.label}
              </li>
            ))}
          </ul>

          {formState?.error && (
            <p
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm font-medium text-red-500"
            >
              <FiAlertTriangle className="mt-0.5 shrink-0" size={14} />
              {formState.error}
            </p>
          )}

          <div className="mt-5 flex flex-col gap-3">
            <button
              type="submit"
              disabled={!ready || pending}
              className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-on-primary shadow-lg shadow-primary/25 transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              )}
              {pending
                ? "Saving…"
                : isEditing
                  ? "Save changes"
                  : "Create service"}
            </button>

            <Link
              href="/admin/services"
              className="rounded-xl border border-line bg-page px-5 py-3.5 text-center text-sm font-semibold text-heading transition-colors hover:border-primary/40 hover:text-primary"
            >
              Cancel
            </Link>
          </div>
        </div>
      </aside>
    </form>
  );
}
