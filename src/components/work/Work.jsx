"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects as defaultProjects } from "@/data/projects";
import WorkCard from "./WorkCard";
import WorkModal from "./WorkModal";

/* ------------------------------------------------------------------ *
 *  ADMIN-READY
 *  <Work projects={fromAdmin} categories={fromAdmin} />
 *
 *  project: {
 *    id, title, category, year, description,
 *    image,          // THUMBNAIL shown in the grid
 *    fullImage,      // the TALL image shown in the pop-up (scrollable)
 *    fullImages?: [] // or several tall images, stacked one after another
 *    tools?: [], client?: "", link?: ""
 *  }
 *  If no fullImage is given, the pop-up falls back to `image`.
 *
 *  categories: ["Social Media", "Branding", "Websites", "Print Item"]
 *  ("All" + counts are automatic.)
 * ------------------------------------------------------------------ */

const defaultCategories = ["Social Media", "Branding", "Websites", "Print Item"];
const ease = [0.22, 1, 0.36, 1];
const pad = (n) => String(n).padStart(2, "0");

export default function Work({
  projects = defaultProjects,
  categories = defaultCategories,
}) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedId, setSelectedId] = useState(null);

  const list = useMemo(
    () =>
      (Array.isArray(projects) ? projects : []).map((p, i) => ({
        ...p,
        id: p.id ?? i,
      })),
    [projects]
  );

  const tabs = useMemo(
    () => ["All", ...categories.filter((c) => c !== "All")],
    [categories]
  );

  const counts = useMemo(() => {
    const map = { All: list.length };
    tabs.forEach((t) => {
      if (t !== "All") map[t] = list.filter((p) => p.category === t).length;
    });
    return map;
  }, [list, tabs]);

  const filtered =
    activeCategory === "All"
      ? list
      : list.filter((p) => p.category === activeCategory);

  /* pop-up navigation stays inside the current filter */
  const selectedIndex = filtered.findIndex((p) => p.id === selectedId);
  const selected = selectedIndex >= 0 ? filtered[selectedIndex] : null;

  const showPrevious = useCallback(() => {
    if (selectedIndex < 0) return;
    setSelectedId(
      filtered[(selectedIndex - 1 + filtered.length) % filtered.length].id
    );
  }, [filtered, selectedIndex]);

  const showNext = useCallback(() => {
    if (selectedIndex < 0) return;
    setSelectedId(filtered[(selectedIndex + 1) % filtered.length].id);
  }, [filtered, selectedIndex]);

  useEffect(() => {
    if (!selected) return;

    const onKey = (e) => {
      if (e.key === "Escape") setSelectedId(null);
      if (e.key === "ArrowLeft") showPrevious();
      if (e.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected, showPrevious, showNext]);

  return (
    <section
      id="projects"
      className="relative overflow-hidden px-4 py-12 sm:px-6 lg:px-10 lg:py-20"
    >
      {/* ---------- atmosphere ---------- */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />
        <div className="absolute -left-40 bottom-20 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      </div>

      <div className="mx-auto max-w-[1350px]">
        {/* ---------- heading ---------- */}
        <div className="mb-12 flex flex-col justify-between gap-7 lg:mb-14 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[4px] text-primary"
            >
              <span className="h-px w-8 bg-primary" />
              A Curated Collection
            </motion.p>

            <div className="overflow-hidden pb-2">
              <motion.h3
                initial={{ y: "110%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease }}
                className="text-5xl font-black leading-[0.95] tracking-[-0.065em] text-heading sm:whitespace-nowrap sm:text-6xl lg:text-7xl xl:text-8xl"
              >
                Selected<span className="text-primary"> Works.</span>
              </motion.h3>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 max-w-xl text-sm leading-8 text-paragraph sm:text-base"
            >
              A collection of visual experiments, creative ideas, and design
              projects crafted across different industries.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 text-sm text-paragraph"
          >
            <span className="h-px w-10 bg-primary" />
            <span>Creative Portfolio / {new Date().getFullYear()}</span>
          </motion.div>
        </div>

        {/* ---------- filter (sliding pill) ---------- */}
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            <div className="inline-flex gap-1 rounded-full border border-line bg-card/60 p-1 backdrop-blur">
              {tabs.map((tab) => {
                const isActive = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab)}
                    className={`relative z-10 flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold transition-colors duration-300 ${
                      isActive ? "text-white" : "text-paragraph hover:text-heading"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="work-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-primary shadow-lg shadow-primary/30"
                      />
                    )}
                    {tab}
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${
                        isActive ? "bg-white/20" : "bg-primary/10 text-primary"
                      }`}
                    >
                      {pad(counts[tab] ?? 0)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-paragraph/60">
            Showing{" "}
            <span className="font-bold text-primary">{pad(filtered.length)}</span>{" "}
            projects
          </p>
        </div>

        {/* ---------- gallery wall: staggered columns ---------- */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:pb-14"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <WorkCard
                key={project.id}
                project={project}
                index={index}
                offsetClass={`${index % 2 === 1 ? "sm:mt-12" : ""} ${
                  index % 3 === 1 ? "lg:mt-16" : "lg:mt-0"
                }`}
                onClick={() => setSelectedId(project.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ---------- empty state ---------- */}
        {filtered.length === 0 && (
          <div className="rounded-3xl border border-dashed border-line bg-card/60 p-14 text-center">
            <p className="text-lg font-bold text-heading">No projects yet</p>
            <p className="mt-2 text-sm text-paragraph">
              Nothing in {activeCategory} right now, try another category.
            </p>
          </div>
        )}

        {/* ---------- bottom CTA ---------- */}
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="group mt-12 flex items-center justify-between gap-6 border-y border-line py-8 sm:py-10"
        >
          <div>
            <p className="text-xs text-paragraph/50">
              Every project tells a different story.
            </p>
            <p className="mt-2 text-2xl font-black tracking-tight text-heading transition-colors duration-300 group-hover:text-primary sm:text-4xl lg:text-5xl">
              Have a project in mind?
            </p>
          </div>

          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line text-2xl text-heading transition-all duration-300 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-white sm:h-20 sm:w-20 sm:text-3xl">
            ↗
          </span>
        </motion.a>
      </div>

      {/* ---------- pop-up ---------- */}
      <WorkModal
        project={selected}
        index={selectedIndex}
        total={filtered.length}
        onClose={() => setSelectedId(null)}
        onPrevious={showPrevious}
        onNext={showNext}
      />
    </section>
  );
}