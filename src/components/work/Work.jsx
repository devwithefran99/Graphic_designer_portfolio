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
  const [expanded, setExpanded] = useState(false);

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

  /* ---------- pagination ----------
   * "All" starts with one card per category; a category tab starts with six
   * cards. "See more" (centered under the grid) reveals the rest.
   */
  const initialVisible =
    activeCategory === "All"
      ? (() => {
          const seen = new Set();
          const picks = [];

          categories
            .filter((category) => category !== "All")
            .forEach((category) => {
              const first = filtered.find((p) => p.category === category);
              if (first) {
                picks.push(first);
                seen.add(category);
              }
            });

          filtered.forEach((p) => {
            if (!seen.has(p.category)) {
              picks.push(p);
              seen.add(p.category);
            }
          });

          return picks;
        })()
      : filtered.slice(0, 6);

  const visible = expanded ? filtered : initialVisible;
  const hasMore = visible.length < filtered.length;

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
      className="relative overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
    >
      {/* ---------- atmosphere ---------- */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />
        <div className="absolute -left-40 bottom-20 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* ---------- heading ---------- */}
        <div className="mb-8 flex flex-col justify-between gap-7 lg:mb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[3px] text-primary sm:tracking-[4px]"
            >
              <span className="h-px w-8 bg-primary" />
              A Curated Collection
            </motion.p>

            {/* No overflow-hidden wrapper here: it clipped the shifted title
                out of view, so on phones the reveal never started. */}
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
              className="section-title"
            >
              Selected<span className="text-primary"> Works.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-4 max-w-xl text-sm leading-7 text-paragraph sm:text-base"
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
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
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
                    onClick={() => {
                      setActiveCategory(tab);
                      setExpanded(false);
                    }}
                    className={`relative z-10 flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-3 text-sm font-semibold transition-colors duration-300 sm:px-5 ${
                      isActive ? "text-on-primary" : "text-paragraph hover:text-heading"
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
                        isActive ? "bg-on-primary/15" : "bg-primary/10 text-primary"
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
            <span className="font-bold text-primary">{pad(visible.length)}</span>{" "}
            of {pad(filtered.length)} projects
          </p>
        </div>

        {/* ---------- gallery grid ---------- */}
        <motion.div
          layout
          className={`grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:gap-x-8 lg:gap-y-12 ${
            // one or two projects fill the row instead of leaving a hole
            visible.length > 2 ? "lg:grid-cols-3" : ""
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <WorkCard
                key={project.id}
                project={project}
                index={index}
                onClick={() => setSelectedId(project.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ---------- see more / show less ---------- */}
        {(hasMore || expanded) && (
          <div className="mt-10 flex justify-center lg:mt-14">
            <motion.button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="group inline-flex items-center gap-3 rounded-full border border-line bg-card/60 px-7 py-4 text-sm font-semibold text-heading backdrop-blur transition-all duration-300 hover:border-primary hover:bg-primary hover:text-on-primary"
            >
              {expanded ? "Show less" : "See more"}

              {!expanded && (
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold tabular-nums text-primary transition-colors duration-300 group-hover:bg-on-primary/15 group-hover:text-on-primary">
                  {pad(filtered.length - visible.length)}
                </span>
              )}

              <span
                aria-hidden="true"
                className={`text-base transition-transform duration-300 ${
                  expanded ? "rotate-180" : ""
                }`}
              >
                ↓
              </span>
            </motion.button>
          </div>
        )}

        {/* ---------- empty state ---------- */}
        {filtered.length === 0 && (
          <div className="rounded-3xl border border-dashed border-line bg-card/60 p-14 text-center">
            <p className="text-lg font-bold text-heading">No projects yet</p>
            <p className="mt-2 text-sm text-paragraph">
              Nothing in {activeCategory} right now, try another category.
            </p>
          </div>
        )}

       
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