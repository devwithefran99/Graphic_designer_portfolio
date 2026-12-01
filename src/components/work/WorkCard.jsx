
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function WorkCard({ project, index, onClick }) {
  return (
    <motion.button
      layout
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
      className="group w-full overflow-hidden rounded-2xl border border-line bg-card text-left shadow-sm transition-shadow duration-500 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

        <div className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full border border-white/30 bg-black/20 text-xl text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          ↗
        </div>

        <div className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-black/30 px-3 py-1.5 text-[10px] font-semibold tracking-wider text-white backdrop-blur-md">
          {project.category}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 p-5">
        <div className="min-w-0">
          <h3 className="truncate text-base font-bold text-heading transition-colors group-hover:text-primary sm:text-lg">
            {project.title}
          </h3>
          <p className="mt-1 text-xs text-paragraph/60">
            {project.year} · {project.category}
          </p>
        </div>

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-paragraph transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
          ↗
        </span>
      </div>
    </motion.button>
  );
}
