
"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export default function WorkModal({
  project,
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
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-card shadow-2xl"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-7">
              <p className="text-xs font-bold uppercase tracking-[3px] text-primary">
                Project Preview
              </p>

              <button
                onClick={onClose}
                aria-label="Close project preview"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-xl text-heading transition-all hover:border-primary hover:bg-primary hover:text-white"
              >
                ×
              </button>
            </div>

            {/* Large image */}
            <div className="relative aspect-[4/3] max-h-[65vh] w-full overflow-hidden bg-secondary">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            {/* Project information */}
            <div className="grid gap-7 p-6 sm:grid-cols-[1fr_auto] sm:p-8">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-primary/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                    {project.category}
                  </span>

                  <span className="text-xs text-paragraph/60">
                    {project.year}
                  </span>
                </div>

                <h2 className="text-2xl font-black tracking-tight text-heading sm:text-4xl">
                  {project.title}
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-paragraph">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tools?.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-line px-3 py-2 text-xs text-paragraph"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center gap-3 sm:self-end">
                <button
                  onClick={onPrevious}
                  aria-label="Previous project"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-xl text-heading transition-all hover:border-primary hover:bg-primary hover:text-white"
                >
                  ←
                </button>

                <button
                  onClick={onNext}
                  aria-label="Next project"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-xl text-heading transition-all hover:border-primary hover:bg-primary hover:text-white"
                >
                  →
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
