"use client";

import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  FiBookOpen,
  FiBriefcase,
  FiMapPin,
  FiCalendar,
} from "react-icons/fi";

/* ------------------------------------------------------------------ *
 *  ADMIN-READY DATA
 *  Pass `education` and/or `experiences` as props (from your admin/API).
 *  Field names are the same as before, so mapping is 1-to-1:
 *
 *  education:   { title, year, institution, location }
 *  experiences: { position, company, period, location }
 * ------------------------------------------------------------------ */

const defaultEducation = [
  {
    title: "Dakhil",
    year: "2020",
    institution: "Munirul Ulom Baria Islamia Dakhil Madrash",
    location: "Rangamatia, Fatickchari, Chattogram",
  },
  {
    title: "Alim",
    year: "2022",
    institution: "Jamia Millia Ahmodia Kamil Madrash",
    location: "Nazirhat, Fatickchari, Chattogram",
  },
  {
    title: "Honors",
    year: "Running",
    institution: "Subhania Alia Kamil Madrassah",
    location: "Pathorghata, Kotowali, Chattogram",
  },
];

const defaultExperiences = [
  {
    position: "Graphic & UX/UI Designer",
    company: "Wiki Tech BD",
    period: "",
    location: "Chattogram, Bangladesh",
  },
  {
    position: "Graphic Designer (Project-Based)",
    company: "Tiger Branding",
    period: "",
    location: "Amsterdam, Netherlands",
  },
  {
    position: "Junior Graphic Designer",
    company: "Marketian Agency",
    period: "2023 – 2024",
    location: "Zakir Hossen Road, Khulshi, Chattogram",
  },
];

const ease = [0.22, 1, 0.36, 1];
const isLive = (text = "") => /running|present|now|current/i.test(text);

/* big backdrop label: a 4-digit year, "NOW", or the entry number */
function bigLabel(text, number) {
  if (isLive(text)) return "NOW";
  const year = String(text).match(/\d{4}/)?.[0];
  return year || number;
}

/* ------------------------------ tilt card ------------------------------ */

function TiltCard({ item }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(380px circle at ${gx}% ${gy}%, color-mix(in srgb, var(--primary) 18%, transparent), transparent 62%)`;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 12);
    rx.set(-(py - 0.5) * 12);
    gx.set(px * 100);
    gy.set(py * 100);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const Icon = item.kind === "education" ? FiBookOpen : FiBriefcase;

  return (
    <div style={{ perspective: 1000 }}>
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="group relative overflow-hidden rounded-3xl border border-line bg-card/80 p-6 shadow-xl shadow-black/5 backdrop-blur transition-colors duration-300 hover:border-primary/50 sm:p-7"
      >
        {/* cursor glare */}
        <motion.div
          aria-hidden
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* top highlight */}
        <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

        <div className="relative flex items-start gap-4">
          {/* icon floats toward the camera */}
          <div
            style={{ transform: "translateZ(42px)" }}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30"
          >
            <Icon size={21} />
          </div>

          <div className="min-w-0 flex-1" style={{ transform: "translateZ(24px)" }}>
            <h3 className="text-lg font-bold leading-snug tracking-tight text-heading sm:text-xl">
              {item.title}
            </h3>

            <p className="mt-1.5 text-sm font-medium text-paragraph">
              {item.org}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary">
                {isLive(item.when) ? (
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                  </span>
                ) : (
                  <FiCalendar size={12} />
                )}
                {item.when || "Experience"}
              </span>

              <span className="inline-flex items-start gap-1.5 text-xs leading-5 text-paragraph/80">
                <FiMapPin className="mt-0.5 shrink-0 text-primary" size={13} />
                {item.location}
              </span>
            </div>
          </div>
        </div>

        <span className="absolute bottom-3 right-5 text-[10px] font-bold tracking-widest text-paragraph/25">
          {item.number}
        </span>
      </motion.div>
    </div>
  );
}

/* ------------------------------ timeline ------------------------------ */

function Row({ item, index }) {
  const left = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, rotateY: left ? 38 : -38, x: left ? -50 : 50, scale: 0.92 }}
      whileInView={{ opacity: 1, rotateY: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.95, ease }}
      style={{ transformPerspective: 1200 }}
      className="group/row relative py-3 pl-10 lg:grid lg:grid-cols-[1fr_72px_1fr] lg:items-center lg:py-5 lg:pl-0"
    >
      {/* card */}
      <div
        className={
          left
            ? "lg:col-start-1 lg:row-start-1 lg:pr-4"
            : "lg:col-start-3 lg:row-start-1 lg:pl-4"
        }
      >
        <TiltCard item={item} />
      </div>

      {/* node on the spine */}
      <div className="absolute left-0 top-10 lg:static lg:col-start-2 lg:row-start-1 lg:flex lg:justify-center">
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.25 }}
          className="relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-background shadow-[0_0_18px_var(--primary)]"
        >
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/40" />
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        </motion.span>
      </div>

      {/* giant outlined backdrop label (desktop only) */}
      <div
        aria-hidden
        className={`pointer-events-none hidden select-none lg:block lg:row-start-1 ${
          left ? "lg:col-start-3 lg:pl-8" : "lg:col-start-1 lg:pr-8 lg:text-right"
        }`}
      >
        <span className="text-[clamp(4rem,9vw,8rem)] font-black leading-none tracking-[-0.06em] text-transparent opacity-15 transition-opacity duration-500 [-webkit-text-stroke:1.5px_var(--heading)] group-hover/row:opacity-40">
          {bigLabel(item.when, item.number)}
        </span>
      </div>
    </motion.div>
  );
}

function Timeline({ items }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 60%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });
  const headTop = useTransform(fill, [0, 1], ["0%", "100%"]);

  if (!items.length) {
    return (
      <p className="py-16 text-center text-sm text-paragraph">
        Nothing here yet.
      </p>
    );
  }

  return (
    <div ref={ref} className="relative">
      {/* spine track */}
      <div className="absolute bottom-6 left-[7px] top-6 w-px bg-line lg:left-1/2 lg:-translate-x-1/2" />

      {/* spine fill (draws as you scroll) */}
      <motion.div
        style={{ scaleY: fill }}
        className="absolute bottom-6 left-[7px] top-6 w-[2px] origin-top -translate-x-[0.5px] bg-gradient-to-b from-primary via-primary to-primary/40 shadow-[0_0_14px_var(--primary)] lg:left-1/2 lg:-translate-x-1/2"
      />

      {/* glowing head that rides the fill */}
      <div className="pointer-events-none absolute bottom-6 left-[7px] top-6 w-px lg:left-1/2">
        <motion.span
          style={{ top: headTop }}
          className="absolute left-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_20px_6px_var(--primary)]"
        />
      </div>

      {items.map((item, index) => (
        <Row key={`${item.kind}-${index}`} item={item} index={index} />
      ))}
    </div>
  );
}

/* ------------------------------ section ------------------------------ */

export default function EducationExperience({
  education = defaultEducation,
  experiences = defaultExperiences,
}) {
  const [tab, setTab] = useState("experience");

  const toItems = (list, kind) =>
    (Array.isArray(list) ? list : []).map((x, i) => ({
      kind,
      number: String(i + 1).padStart(2, "0"),
      title: (kind === "education" ? x.title : x.position) || "Untitled",
      org: (kind === "education" ? x.institution : x.company) || "",
      when: (kind === "education" ? x.year : x.period) || "",
      location: x.location || "",
    }));

  const data = {
    experience: toItems(experiences, "experience"),
    education: toItems(education, "education"),
  };

  const tabs = [
    { id: "experience", label: "Experience", Icon: FiBriefcase },
    { id: "education", label: "Education", Icon: FiBookOpen },
  ];

  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      {/* ---------- atmosphere ---------- */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />
        <div className="absolute -right-40 bottom-40 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />

        {/* 3D perspective floor */}
        <div className="absolute inset-x-0 bottom-0 h-[55%] overflow-hidden [mask-image:linear-gradient(to_top,black,transparent)] [perspective:700px]">
          <div className="absolute inset-x-[-50%] bottom-[-30%] h-[140%] origin-bottom opacity-[0.14] [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:60px_60px] [transform:rotateX(62deg)]" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl">
        {/* ---------- intro ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="mb-10 flex flex-col items-start justify-between gap-8 lg:mb-14 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[4px] text-primary">
              <span className="h-px w-8 bg-primary" />
              My journey
            </p>

            <h2 className="text-3xl font-black tracking-tight text-heading sm:text-5xl">
              Education &amp; Experience
              <span className="text-primary">.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-paragraph sm:text-base">
              A little journey through what I&apos;ve learned and where I&apos;ve
              put my creativity into practice.
            </p>
          </div>

          {/* tab switch */}
          <div
            role="tablist"
            className="relative inline-flex rounded-full border border-line bg-card/60 p-1 backdrop-blur"
          >
            {tabs.map(({ id, label, Icon }) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`relative z-10 flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors duration-300 sm:px-6 ${
                    active ? "text-white" : "text-paragraph hover:text-heading"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="resume-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-primary shadow-lg shadow-primary/30"
                    />
                  )}
                  <Icon size={16} />
                  {label}
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      active ? "bg-white/20" : "bg-primary/10 text-primary"
                    }`}
                  >
                    {String(data[id].length).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* ---------- 3D timeline ---------- */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Timeline items={data[tab]} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}