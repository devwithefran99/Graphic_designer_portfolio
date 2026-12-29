"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectImage from "./ProjectImage";

const ease = [0.22, 1, 0.36, 1];
const pad = (n) => String(n).padStart(2, "0");

/* the tall image(s), shown inside a clean frame (browser bar for websites) */
function TallFrame({ project }) {
  const sources =
    Array.isArray(project.fullImages) && project.fullImages.length
      ? project.fullImages
      : [project.fullImage || project.image];

  const isWeb = project.category === "Websites";

  let host = "";
  try {
    host = project.link ? new URL(project.link).hostname : "";
  } catch {
    host = "";
  }

  return (
    <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-xl border border-line bg-card shadow-2xl shadow-black/25">
      {isWeb && (
        <div className="flex items-center gap-3 border-b border-line bg-secondary px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
          </span>
          <span className="mx-auto max-w-[60%] truncate rounded-md bg-card px-3 py-1 text-[11px] text-paragraph/70">
            {host || "preview"}
          </span>
          <span className="w-10" />
        </div>
      )}

      <div className="min-h-[40vh] bg-secondary">
        {sources.map((src, i) => (
          <ProjectImage
            key={`${src}-${i}`}
            src={src}
            alt={`${project.title} ${sources.length > 1 ? i + 1 : ""}`.trim()}
            width={0}
            height={0}
            sizes="(max-width: 1024px) 95vw, 60vw"
            style={{ width: "100%", height: "auto" }}
            className="block"
          />
        ))}
      </div>
    </div>
  );
}

/* description, tools, link: used in the side panel (desktop) and below the image (mobile) */
function Details({ project }) {
  return (
    <>
      {project.client && (
        <p className="mt-3 text-sm text-paragraph/70">
          Client:{" "}
          <span className="font-semibold text-heading">{project.client}</span>
        </p>
      )}

      {project.description && (
        <p className="mt-5 text-sm leading-7 text-paragraph">
          {project.description}
        </p>
      )}

      {project.tools?.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-lg border border-line bg-card px-3 py-2 text-xs font-medium text-paragraph"
            >
              {tool}
            </span>
          ))}
        </div>
      )}

      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-on-primary shadow-lg shadow-primary/25 transition-shadow hover:shadow-primary/40"
        >
          Visit project
          <span className="transition-transform duration-300 group-hover:rotate-45">
            ↗
          </span>
        </a>
      )}
    </>
  );
}

function Nav({ index, total, onPrevious, onNext }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs font-bold tabular-nums tracking-widest text-paragraph">
        {pad(index + 1)}
        <span className="text-paragraph/40"> / {pad(total)}</span>
      </span>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onPrevious}
          aria-label="Previous project"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-xl text-heading transition-all hover:border-primary hover:bg-primary hover:text-on-primary"
        >
          ←
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label="Next project"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-xl text-heading transition-all hover:border-primary hover:bg-primary hover:text-on-primary"
        >
          →
        </button>
      </div>
    </div>
  );
}

/* keyed by project id, so scroll position + progress reset on prev/next */
function ModalBody({ project, index, total, onPrevious, onNext }) {
  const scrollRef = useRef(null);
  const [progress, setProgress] = useState(0);

  // focus the scroller so ↑ ↓ PageUp PageDown Space work straight away
  useEffect(() => {
    scrollRef.current?.focus({ preventScroll: true });
  }, []);

  const onScroll = (e) => {
    const el = e.currentTarget;
    const max = el.scrollHeight - el.clientHeight;
    setProgress(max > 0 ? el.scrollTop / max : 0);
  };

  const toTop = () =>
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease }}
      className="grid h-full grid-rows-[auto_minmax(0,1fr)] lg:grid-cols-[360px_minmax(0,1fr)] lg:grid-rows-1"
    >
      {/* ---------- info panel (compact header on mobile) ---------- */}
      <aside className="flex flex-col justify-between border-b border-line p-5 pr-16 sm:p-6 sm:pr-16 lg:border-b-0 lg:border-r lg:p-9 lg:pr-9">
        <div>
          <p className="mb-6 hidden items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-primary lg:flex">
            <span className="h-px w-8 bg-primary" />
            Project Preview
          </p>

          <div className="mb-3 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {project.category}
            </span>

            {project.year && (
              <span className="text-xs font-semibold text-paragraph/60">
                {project.year}
              </span>
            )}
          </div>

          <h2 className="text-2xl font-black leading-[1.05] tracking-tight text-heading sm:text-3xl">
            {project.title}
          </h2>

          <div className="hidden lg:block">
            <Details project={project} />
          </div>
        </div>

        <div className="hidden border-t border-line pt-6 lg:block">
          <Nav index={index} total={total} onPrevious={onPrevious} onNext={onNext} />
        </div>
      </aside>

      {/* ---------- scrollable tall image ---------- */}
      <div className="relative min-h-0">
        {/* reading progress */}
        <div className="absolute inset-x-0 top-0 z-10 h-[3px] bg-line/60">
          <div
            className="h-full origin-left bg-primary shadow-[0_0_10px_var(--primary)]"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        <div
          ref={scrollRef}
          tabIndex={0}
          onScroll={onScroll}
          aria-label={`${project.title} full preview, scrollable`}
          className="h-full overflow-y-auto overscroll-contain bg-secondary p-4 outline-none [scrollbar-color:var(--primary)_transparent] [scrollbar-width:thin] sm:p-8 lg:p-10"
        >
          <TallFrame project={project} />

          {/* mobile: details + navigation under the image */}
          <div className="mx-auto mt-8 max-w-3xl pb-4 lg:hidden">
            <Details project={project} />
            <div className="mt-8 border-t border-line pt-6">
              <Nav index={index} total={total} onPrevious={onPrevious} onNext={onNext} />
            </div>
          </div>

          <div className="h-10" />
        </div>

        {/* scroll hint */}
        <AnimatePresence>
          {progress < 0.02 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="pointer-events-none absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/70 px-4 py-2.5 text-[11px] font-semibold text-white backdrop-blur-md"
            >
              Scroll to view
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              >
                ↓
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* back to top */}
        <AnimatePresence>
          {progress > 0.12 && (
            <motion.button
              type="button"
              onClick={toTop}
              aria-label="Back to top"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-lg text-on-primary shadow-xl shadow-primary/30"
            >
              ↑
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function WorkModal({
  project,
  index = 0,
  total = 0,
  onClose,
  onPrevious,
  onNext,
}) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.4, ease }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            className="relative h-[92svh] max-h-[960px] w-full max-w-6xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-card shadow-2xl sm:rounded-[2rem]"
          >
            {/* close */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card/80 text-xl text-heading backdrop-blur transition-all hover:rotate-90 hover:border-primary hover:bg-primary hover:text-on-primary"
            >
              ×
            </button>

            <AnimatePresence mode="wait">
              <ModalBody
                key={project.id}
                project={project}
                index={index}
                total={total}
                onPrevious={onPrevious}
                onNext={onNext}
              />
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}