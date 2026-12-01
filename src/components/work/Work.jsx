
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/data/projects";
import WorkCard from "./WorkCard";
import WorkModal from "./WorkModal";

const categories = [
  "All",
  "Restaurant",
  "Travel",
  "E-commerce",
  "Branding",
  "Social Media",
  "Fashion",
];

export default function Work() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  const activeIndex = projects.findIndex(
    (project) => project.id === selectedProject?.id
  );

  const showPrevious = () => {
    const index =
      (activeIndex - 1 + projects.length) % projects.length;

    setSelectedProject(projects[index]);
  };

  const showNext = () => {
    const index = (activeIndex + 1) % projects.length;

    setSelectedProject(projects[index]);
  };

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
      if (e.key === "ArrowLeft") showPrevious();
      if (e.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative overflow-hidden px-4 py-4 sm:px-6 lg:px-10 lg:py-10"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-40 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />

      <div className="mx-auto max-w-[1450px]">

        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-7 lg:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-5 text-xs font-bold uppercase tracking-[4px] text-primary"
            >
              A Curated Collection
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="whitespace-nowrap text-5xl font-black tracking-[-0.065em] text-heading sm:text-6xl lg:text-7xl xl:text-8xl">
  Selected<span className="text-primary"> Works.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="mt-6 max-w-xl text-sm leading-8 text-paragraph sm:text-base"
            >
              A collection of visual experiments, creative ideas,
              and design projects crafted across different industries.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 text-sm text-paragraph"
          >
            <span className="h-px w-10 bg-primary" />
            <span>Creative Portfolio / 2026</span>
          </motion.div>
        </div>

        {/* Category filters */}
        <div className="mb-10 flex flex-wrap gap-2.5">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative overflow-hidden rounded-full border px-5 py-2.5 text-xs font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "border-primary bg-primary text-white shadow-lg shadow-primary/20"
                  : "border-line bg-card/70 text-paragraph hover:border-primary/50 hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-xs text-paragraph/60">
            Showing{" "}
            <span className="font-bold text-primary">
              {filteredProjects.length.toString().padStart(2, "0")}
            </span>{" "}
            Projects
          </p>

          <p className="hidden text-[10px] font-bold uppercase tracking-[2px] text-paragraph/40 sm:block">
            Click to Explore ↗
          </p>
        </div>

        {/* Gallery */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <WorkCard
                key={project.id}
                project={project}
                index={index}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-line bg-card p-12 text-center">
            <p className="text-lg font-bold text-heading">
              No projects found
            </p>
            <p className="mt-2 text-sm text-paragraph">
              Try another category.
            </p>
          </div>
        )}

        {/* Bottom decoration */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-line pt-8 sm:flex-row">
          <p className="text-xs text-paragraph/50">
            Every project tells a different story.
          </p>

          <a
            href="#contact"
            className="group flex items-center gap-3 text-sm font-bold text-primary"
          >
            Have a project in mind?
            <span className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </a>
        </div>

      </div>

      {/* Project modal */}
      <WorkModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrevious={showPrevious}
        onNext={showNext}
      />
    </section>
  );
}
