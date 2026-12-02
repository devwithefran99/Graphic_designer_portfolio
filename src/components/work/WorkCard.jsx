"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export default function WorkCard({ project, index, offsetClass = "", onClick }) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.09, ease }}
      className={offsetClass}
    >
      <button
        type="button"
        onClick={onClick}
        aria-label={`Open ${project.title}`}
        className="group block w-full text-left"
      >
        {/* thumbnail */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line bg-secondary transition-all duration-500 group-hover:rounded-[2.25rem] group-hover:border-primary/50 group-hover:shadow-2xl group-hover:shadow-primary/15">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
          />

          {/* soft vignette on hover */}
          <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/35" />

          {/* number */}
          <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-black/25 px-3 py-1.5 text-[10px] font-bold tabular-nums tracking-[2px] text-white backdrop-blur-md">
            {number}
          </span>

          {/* corner arrow (always visible, great for touch) */}
          <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/25 text-lg text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary">
            ↗
          </span>

          {/* centre "view" pill */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
            <span className="translate-y-3 scale-90 rounded-full bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[2px] text-black shadow-2xl transition-transform duration-500 group-hover:translate-y-0 group-hover:scale-100">
              View project
            </span>
          </div>

          {/* drawing line */}
          <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-primary shadow-[0_0_14px_var(--primary)] transition-all duration-700 ease-out group-hover:w-full" />
        </div>

        {/* caption */}
        <div className="mt-5 flex items-start justify-between gap-4 px-1">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold tracking-tight text-heading transition-colors duration-300 group-hover:text-primary sm:text-xl">
              {project.title}
            </h3>

            <p className="mt-1.5 flex items-center gap-2 text-xs text-paragraph/70">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {project.category}
              {project.year && <span className="text-paragraph/40">· {project.year}</span>}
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