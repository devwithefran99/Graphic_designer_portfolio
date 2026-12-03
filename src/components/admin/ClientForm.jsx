"use client";

import { useActionState, useRef, useState } from "react";
import {
  FiAlertTriangle,
  FiArrowDown,
  FiArrowUp,
  FiRefreshCw,
  FiTrash2,
  FiUploadCloud,
} from "react-icons/fi";
import { createClient } from "@/app/admin/(dashboard)/clients/actions";
import { ACCEPT, MAX_MB, formatSize, useImageSlot } from "./useImageUpload";

const inputClass =
  "w-full rounded-xl border border-line bg-page px-4 py-3 text-sm text-heading placeholder:text-paragraph/50 transition-colors focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10";

const labelClass =
  "mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-paragraph";

const rows = [
  { value: 1, label: "Top row", hint: "Scrolls left", Icon: FiArrowUp },
  { value: 2, label: "Bottom row", hint: "Scrolls right", Icon: FiArrowDown },
];

export default function ClientForm() {
  const [formState, formAction, pending] = useActionState(createClient, {});

  const [name, setName] = useState("");
  const [sector, setSector] = useState("");
  const [href, setHref] = useState("");
  const [scale, setScale] = useState("1");
  const [row, setRow] = useState(1);

  const logo = useImageSlot("", "portfolio/clients");
  const inputRef = useRef(null);
  const [drag, setDrag] = useState(false);

  const src = logo.state.preview || logo.state.url;
  const uploading = logo.state.status === "uploading";
  const ready = Boolean(name.trim()) && Boolean(logo.state.url) && !uploading;

  const dropHandlers = {
    onDragOver: (event) => {
      event.preventDefault();
      setDrag(true);
    },
    onDragLeave: () => setDrag(false),
    onDrop: (event) => {
      event.preventDefault();
      setDrag(false);
      logo.pick(event.dataTransfer.files?.[0]);
    },
  };

  return (
    <form
      action={formAction}
      className="rounded-3xl border border-line bg-card p-5 sm:p-7"
    >
      <div className="mb-6 flex items-center gap-4">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-base font-black text-primary">
          +
        </span>
        <div>
          <h2 className="text-base font-bold text-heading">Add a logo</h2>
          <p className="text-xs text-paragraph/70">
            Upload a client mark and pick which marquee row it scrolls in.
          </p>
        </div>
      </div>

      <input type="hidden" name="logo" value={logo.state.url} />

      <div className="grid gap-5 md:grid-cols-[200px_minmax(0,1fr)]">
        {/* ---------- logo uploader ---------- */}
        <div>
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPT}
            tabIndex={-1}
            className="sr-only"
            onChange={(event) => {
              logo.pick(event.target.files?.[0]);
              event.target.value = ""; // lets you pick the same file again
            }}
          />

          <div {...dropHandlers}>
            {!src ? (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className={`group flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-5 text-center transition-all ${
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
                <span className="max-w-[14rem] text-xs leading-5 text-paragraph/70">
                  PNG, WEBP or JPG · up to {MAX_MB} MB. A transparent background
                  looks best.
                </span>
              </button>
            ) : (
              <div
                className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                  drag ? "border-primary" : "border-line"
                }`}
              >
                <div className="relative aspect-square">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt=""
                    className="absolute inset-0 h-full w-full object-contain p-3"
                  />

                  {uploading && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/60 px-5 backdrop-blur-sm">
                      <span className="text-2xl font-black tabular-nums text-white">
                        {logo.state.progress}%
                      </span>
                      <div className="h-1.5 w-full max-w-[10rem] overflow-hidden rounded-full bg-white/25">
                        <div
                          className="h-full rounded-full bg-primary transition-all duration-200"
                          style={{ width: `${logo.state.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-white/70">Uploading…</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-line bg-card px-3 py-2.5">
                  <p className="min-w-0 truncate text-[11px] text-paragraph/70">
                    {logo.state.name ? (
                      <>
                        <span className="font-semibold text-heading">
                          {logo.state.name}
                        </span>
                        {" · "}
                        {formatSize(logo.state.size)}
                      </>
                    ) : (
                      "Current logo"
                    )}
                  </p>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => inputRef.current?.click()}
                      disabled={uploading}
                      aria-label="Replace logo"
                      className="flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-[11px] font-semibold text-heading transition-colors hover:border-primary hover:text-primary disabled:opacity-50"
                    >
                      <FiRefreshCw size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={logo.clear}
                      aria-label="Remove logo"
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-line text-paragraph transition-colors hover:border-red-400 hover:text-red-500"
                    >
                      <FiTrash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {logo.state.error && (
            <p
              role="alert"
              className="mt-2 flex items-start gap-1.5 text-xs font-medium text-red-500"
            >
              <FiAlertTriangle className="mt-0.5 shrink-0" size={13} />
              {logo.state.error}
            </p>
          )}
        </div>

        {/* ---------- details ---------- */}
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="client-name" className={labelClass}>
                Client name *
              </label>
              <input
                id="client-name"
                name="name"
                required
                maxLength={80}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Al Haramain"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="client-sector" className={labelClass}>
                Sector
              </label>
              <input
                id="client-sector"
                name="sector"
                maxLength={60}
                value={sector}
                onChange={(event) => setSector(event.target.value)}
                placeholder="Hajj & Umrah"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="client-href" className={labelClass}>
                Website link
              </label>
              <input
                id="client-href"
                name="href"
                type="url"
                maxLength={300}
                value={href}
                onChange={(event) => setHref(event.target.value)}
                placeholder="https://example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="client-scale" className={labelClass}>
                Optical scale
              </label>
              <input
                id="client-scale"
                name="scale"
                type="number"
                min="0.2"
                max="5"
                step="0.05"
                value={scale}
                onChange={(event) => setScale(event.target.value)}
                className={inputClass}
              />
              <p className="mt-1.5 text-[11px] text-paragraph/60">
                Use 0.7 for padded logos, up to 3 for very small marks.
              </p>
            </div>
          </div>

          <div>
            <p className={labelClass}>Which row? *</p>
            <div
              role="radiogroup"
              aria-label="Marquee row"
              className="grid grid-cols-2 gap-3"
            >
              {rows.map(({ value, label, hint, Icon }) => {
                const selected = row === value;

                return (
                  <label key={value} className="cursor-pointer">
                    <input
                      type="radio"
                      name="row"
                      value={value}
                      checked={selected}
                      onChange={() => setRow(value)}
                      className="peer sr-only"
                    />
                    <span
                      className={`flex items-center gap-3 rounded-xl border p-3 transition-all peer-focus-visible:ring-4 peer-focus-visible:ring-primary/20 ${
                        selected
                          ? "border-primary bg-primary/5"
                          : "border-line bg-page hover:border-primary/40"
                      }`}
                    >
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
                          selected
                            ? "bg-primary text-on-primary"
                            : "bg-primary/10 text-primary"
                        }`}
                      >
                        <Icon size={15} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-bold text-heading">
                          {label}
                        </span>
                        <span className="block text-[11px] text-paragraph/60">
                          {hint}
                        </span>
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {formState?.error && (
            <p
              role="alert"
              className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm font-medium text-red-500"
            >
              {formState.error}
            </p>
          )}

          <button
            type="submit"
            disabled={!ready || pending}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-on-primary shadow-lg shadow-primary/25 transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {pending && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            )}
            {uploading
              ? "Uploading logo…"
              : pending
                ? "Adding…"
                : "Add logo"}
          </button>
        </div>
      </div>
    </form>
  );
}
