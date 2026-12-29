"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { useLenis } from "lenis/react";

/* ------------------------------------------------------------------ *
 *  ADMIN-READY DATA
 *  Pass your own list with the `services` prop (from your admin/API).
 *  Only `title` is required:
 *
 *  { category, title, description, tags: [], href }
 *
 *  Numbers (01, 02…) and the "/ 04" total are generated automatically,
 *  so adding or removing a service in admin just works.
 * ------------------------------------------------------------------ */

const defaultServices = [
  {
    category: "Brand & Identity",
    title: "Brand Identity Design",
    description:
      "Creating unique brand identities that communicate your business values and make your brand memorable.",
    tags: ["Logo Design", "Brand Identity", "Visual Guidelines"],
    href: "#contact",
  },
  {
    category: "Social Media Design",
    title: "Social Media Design",
    description:
      "Designing attractive social media content that captures attention and helps brands connect with their audience.",
    tags: ["Social Posts", "Ad Creatives", "Campaign Design"],
    href: "#contact",
  },
  {
    category: "UI/UX Design",
    title: "UI/UX Design",
    description:
      "Designing clean and user-friendly digital experiences for websites and mobile applications.",
    tags: ["Website UI", "Mobile App UI", "Prototyping"],
    href: "#contact",
  },
  {
    category: "Digital Design",
    title: "Digital & Web Design",
    description:
      "Turning ideas into modern digital experiences through thoughtful layouts and creative visual solutions.",
    tags: ["Landing Pages", "Web Design", "Creative Assets"],
    href: "#contact",
  },
];

const ease = [0.22, 1, 0.36, 1];

// little "+" registration marks in the card corners
function Corner({ className }) {
  return (
    <span
      aria-hidden
      className={`absolute select-none text-[13px] font-light leading-none text-paragraph/40 ${className}`}
    >
      +
    </span>
  );
}

export default function Services({ services }) {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  /* normalise whatever comes from admin */
  const source = Array.isArray(services) ? services : defaultServices;
  const items = source
    .filter((s) => s && (s.title || s.category))
    .map((s, i) => ({
      category: s.category || "",
      title: s.title || "Untitled service",
      description: s.description || "",
      tags: Array.isArray(s.tags) ? s.tags : [],
      href: s.href || "",
      number: String(i + 1).padStart(2, "0"),
    }));
  const total = items.length;
  const totalLabel = String(total).padStart(2, "0");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const progressBar = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!total) return;
    setActiveIndex(Math.min(total - 1, Math.max(0, Math.floor(p * total))));
  });

  const lenis = useLenis();

  /* click an index / dot -> scroll to that card */
  const goTo = (i) => {
    const el = sectionRef.current;
    if (!el || !total) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    const target = top + ((i + 0.5) / total) * range;

    if (lenis) lenis.scrollTo(target);
    else window.scrollTo({ top: target, behavior: "smooth" });
  };

  if (!total) return null;

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative"
      style={{ height: `${total * 100}svh` }}
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden px-4 pb-24 pt-20 sm:px-6 sm:pb-[104px] sm:pt-[92px] lg:px-8">
        {/* ---------- quiet atmosphere ---------- */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />
          <div className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06] [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:70px_70px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_72%)]" />
        </div>

        <div className="mx-auto w-full max-w-7xl">
          {/* ---------- heading ---------- */}
          <div className="mb-4 flex items-end justify-between gap-6 sm:mb-8">
            <div>
              <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[3px] text-primary sm:tracking-[4px]">
                <span className="h-px w-8 bg-primary" />
                What I do
              </p>

              <h2 className="section-title">
                My Services<span className="text-primary">.</span>
              </h2>
            </div>

            <p className="hidden max-w-xs text-right text-sm leading-6 text-paragraph sm:block">
              Creative solutions to help your brand grow and stand out.
            </p>
          </div>

          <div className="grid gap-0 lg:grid-cols-[230px_1fr] lg:gap-12">
            {/* ---------- index list (desktop) ---------- */}
            <nav
              aria-label="Services index"
              className="hidden border-t border-line lg:block"
            >
              {items.map((service, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={`${service.number}-nav`}
                    type="button"
                    onClick={() => goTo(index)}
                    className="group relative flex w-full items-center gap-4 border-b border-line py-4 text-left"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="services-active"
                        transition={{ duration: 0.5, ease }}
                        className="absolute -left-3 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-full bg-primary"
                      />
                    )}

                    <span
                      className={`text-xs font-bold tabular-nums transition-colors duration-500 ${
                        isActive ? "text-primary" : "text-paragraph/40"
                      }`}
                    >
                      {service.number}
                    </span>

                    <span
                      className={`text-sm font-semibold transition-all duration-500 ${
                        isActive
                          ? "translate-x-1 text-heading"
                          : "text-paragraph/55 group-hover:text-heading"
                      }`}
                    >
                      {service.title}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* ---------- stacked cards ---------- */}
            <div
              className="relative h-[clamp(270px,calc(100svh-345px),480px)] sm:h-[clamp(310px,calc(100svh-430px),400px)]"
              style={{ perspective: 1400 }}
            >
              {items.map((service, index) => {
                const distance = index - activeIndex;
                const isActive = distance === 0;

                return (
                  <motion.div
                    key={`${service.number}-${service.title}`}
                    initial={false}
                    animate={{
                      y: distance < 0 ? -110 : distance * 22,
                      scale: distance < 0 ? 0.97 : 1 - distance * 0.04,
                      rotateX: distance < 0 ? 8 : 0,
                      opacity:
                        distance < 0
                          ? 0
                          : isActive
                          ? 1
                          : Math.max(0.2, 0.7 - distance * 0.25),
                    }}
                    transition={{ duration: 0.85, ease }}
                    style={{
                      zIndex: total - index,
                      pointerEvents: isActive ? "auto" : "none",
                      transformOrigin: "50% 0%",
                    }}
                    className="absolute inset-0"
                  >
                    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-line bg-card p-5 shadow-2xl shadow-black/10 min-[380px]:p-6 sm:p-8 xl:p-10">
                      {/* soft spotlight */}
                      <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />

                      {/* active hairline */}
                      <div className="absolute inset-x-0 top-0 h-px bg-line">
                        <motion.div
                          animate={{ width: isActive ? 120 : 0 }}
                          transition={{ duration: 0.9, delay: isActive ? 0.2 : 0, ease }}
                          className="h-px bg-primary"
                        />
                      </div>

                      <Corner className="left-3 top-2" />
                      <Corner className="right-3 top-2" />
                      <Corner className="bottom-2 left-3" />
                      <Corner className="bottom-2 right-3" />

                      {/* top row */}
                      <div className="relative flex items-center justify-between gap-4">
                        <span className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[1.5px] text-paragraph sm:text-xs sm:tracking-[3px]">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {service.category}
                        </span>

                        <span className="shrink-0 text-sm font-bold tabular-nums text-paragraph">
                          {service.number}{" "}
                          <span className="text-paragraph/40">/ {totalLabel}</span>
                        </span>
                      </div>

                      {/* middle: big number + title/description */}
                      <div className="relative flex items-end gap-8 lg:gap-12">
                        <span
                          aria-hidden
                          className="hidden select-none bg-gradient-to-b from-heading to-heading/5 bg-clip-text text-[8.5rem] font-black leading-[0.8] tracking-[-0.08em] text-transparent md:block lg:text-[10rem]"
                        >
                          {service.number}
                        </span>

                        <div className="max-w-2xl">
                          {/* masked line reveal */}
                          <div className="overflow-hidden pb-1">
                            <motion.h3
                              animate={{ y: isActive ? "0%" : "110%" }}
                              transition={{
                                duration: 0.85,
                                delay: isActive ? 0.12 : 0,
                                ease,
                              }}
                              className="text-2xl font-black leading-[1.1] tracking-tight text-heading min-[380px]:text-3xl sm:text-4xl xl:text-5xl"
                            >
                              {service.title}
                            </motion.h3>
                          </div>

                          <motion.p
                            animate={{
                              opacity: isActive ? 1 : 0,
                              y: isActive ? 0 : 18,
                            }}
                            transition={{
                              duration: 0.7,
                              delay: isActive ? 0.26 : 0,
                              ease,
                            }}
                            className="mt-3 max-w-xl text-sm leading-6 text-paragraph min-[380px]:leading-7 sm:mt-4 sm:text-base"
                          >
                            {service.description}
                          </motion.p>
                        </div>
                      </div>

                      {/* tags + link */}
                      <div className="relative flex items-end justify-between gap-4">
                        <motion.ul
                          animate={{
                            opacity: isActive ? 1 : 0,
                            y: isActive ? 0 : 14,
                          }}
                          transition={{
                            duration: 0.7,
                            delay: isActive ? 0.36 : 0,
                            ease,
                          }}
                          className="flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4 text-[10px] font-semibold uppercase tracking-[1px] sm:gap-x-6 sm:tracking-[2px] text-paragraph sm:text-xs"
                        >
                          {service.tags.map((tag) => (
                            <li key={tag} className="flex items-center gap-2">
                              <span className="text-primary">+</span>
                              {tag}
                            </li>
                          ))}
                        </motion.ul>

                        {service.href && (
                          <a
                            href={service.href}
                            aria-label={`Learn more about ${service.title}`}
                            className="group hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line text-lg text-heading transition-all duration-300 hover:border-primary hover:bg-primary hover:text-on-primary sm:flex"
                          >
                            <span className="transition-transform duration-300 group-hover:rotate-45">
                              ↗
                            </span>
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* ---------- progress ---------- */}
          <div className="mt-8 sm:mt-12">
            <div className="relative h-px w-full bg-line">
              <motion.div
                className="absolute inset-y-0 left-0 h-[2px] w-full origin-left -translate-y-px rounded-full bg-primary"
                style={{ scaleX: progressBar }}
              />
            </div>

            <div className="mt-1 flex items-center justify-between">
              {/* dots only on small screens (desktop has the index list) */}
              <div className="-ml-1 flex items-center lg:invisible">
                {items.map((service, index) => (
                  <button
                    key={`${service.number}-dot`}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Go to ${service.title}`}
                    className="px-1 py-4"
                  >
                    <span
                      className={`block h-1 rounded-full transition-all duration-500 ${
                        index === activeIndex
                          ? "w-10 bg-primary"
                          : "w-3 bg-primary/20"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <span className="text-xs font-bold tabular-nums tracking-widest text-paragraph">
                {String(activeIndex + 1).padStart(2, "0")} / {totalLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}