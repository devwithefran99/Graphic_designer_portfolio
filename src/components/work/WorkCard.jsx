"use client";

import { motion } from "framer-motion";
import ProjectImage from "./ProjectImage";

const ease = [0.22, 1, 0.36, 1];

/**
 * Behance-style card: the thumbnail is a landscape rectangle (404:316, the
 * Behance cover ratio) shown in full, with the title underneath.
 * Upload thumbnails around 1212 x 948 px and nothing gets cropped.
 */
export default function WorkCard({ project, index, onClick }) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease }}
    >
      <button
        type="button"
        onClick={onClick}
        aria-label={`Open ${project.title}`}
        className="group block w-full text-left"
      >
        {/* thumbnail */}
        <div className="relative aspect-[404/316] overflow-hidden rounded-xl border border-line bg-secondary shadow-sm transition-all duration-500 group-hover:-translate-y-1 group-hover:border-primary/40 group-hover:shadow-2xl group-hover:shadow-primary/15">
          <ProjectImage
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />

          {/* hover: soft shade + "View project" */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          <span className="absolute bottom-4 left-4 flex translate-y-2 items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[2px] text-black opacity-0 shadow-xl transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            View project
            <span className="transition-transform duration-300 group-hover:rotate-45">
              ↗
            </span>
          </span>

          {/* progress line on hover */}
          <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-primary shadow-[0_0_14px_var(--primary)] transition-all duration-700 ease-out group-hover:w-full" />
        </div>

        {/* caption */}
        <div className="mt-4 flex items-start justify-between gap-4 px-0.5">
          <div className="min-w-0">
            <h3 className="truncate text-base font-bold tracking-tight text-heading transition-colors duration-300 group-hover:text-primary sm:text-lg">
              {project.title}
            </h3>

            <p className="mt-1 flex items-center gap-2 text-xs text-paragraph/70">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span className="truncate">{project.category}</span>
              {project.year && (
                <span className="shrink-0 text-paragraph/40">· {project.year}</span>
              )}
            </p>
          </div>

          <span className="pt-1 text-xs font-bold tabular-nums text-paragraph/30">
            {number}
          </span>
        </div>
      </button>
    </motion.div>
  );
}