
"use client";

import { motion } from "framer-motion";
import {
  FiBookOpen,
  FiBriefcase,
  FiMapPin,
  FiCalendar,
} from "react-icons/fi";

const education = [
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

const experiences = [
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

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function TimelineCard({ item, type, index }) {
  const isEducation = type === "education";

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -5 }}
      className="group relative pl-7 sm:pl-9"
    >
      {/* Timeline dot */}
      <span className="absolute left-0 top-7 h-3 w-3 rounded-full border-2 border-primary bg-background shadow-[0_0_12px_var(--color-primary)]" />

      {/* Card */}
      <div className="relative overflow-hidden rounded-2xl border border-line bg-card p-5 transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-lg group-hover:shadow-primary/5 sm:p-6">

        {/* Small top accent */}
        <div className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 bg-primary transition-transform duration-300 group-hover:scale-y-100" />

        <div className="flex items-start gap-4">

          {/* Icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:rotate-[-6deg] group-hover:bg-primary group-hover:text-white">
            {isEducation ? (
              <FiBookOpen size={22} />
            ) : (
              <FiBriefcase size={22} />
            )}
          </div>

          {/* Details */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold leading-snug text-heading sm:text-lg">
                {item.title || item.position}
              </h3>

              <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary">
                {isEducation ? item.year : item.period || "Experience"}
              </span>
            </div>

            <p className="mt-2 text-sm font-medium text-paragraph">
              {item.institution || item.company}
            </p>

            <div className="mt-3 flex items-start gap-2 text-xs leading-5 text-paragraph/80">
              <FiMapPin className="mt-0.5 shrink-0 text-primary" size={14} />
              <span>{item.location}</span>
            </div>
          </div>
        </div>

        {/* Index */}
        <span className="absolute bottom-3 right-4 text-[10px] font-bold tracking-widest text-paragraph/20">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </motion.div>
  );
}

function TimelineColumn({ title, icon, items, type }) {
  return (
    <div>
      {/* Column heading */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {icon}
        </div>

        <div>
          <h2 className="text-2xl font-bold tracking-tight text-heading sm:text-3xl">
            {title}
          </h2>
          <div className="mt-2 h-[3px] w-20 rounded-full bg-primary" />
        </div>

        <span className="ml-auto text-xs font-semibold text-paragraph">
          {String(items.length).padStart(2, "0")} ENTRIES
        </span>
      </div>

      {/* Timeline */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative space-y-5"
      >
        {/* Timeline line */}
        <div className="absolute bottom-7 left-[5px] top-7 w-px bg-gradient-to-b from-primary/70 via-primary/30 to-transparent" />

        {items.map((item, index) => (
          <TimelineCard
            key={`${type}-${index}`}
            item={item}
            type={type}
            index={index}
          />
        ))}
      </motion.div>
    </div>
  );
}

export default function EducationExperience() {
  return (
    <section
      id="experience"
      className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-xs font-bold tracking-[4px] text-primary">
            MY JOURNEY
          </p>

          <h2 className="text-3xl font-black tracking-tight text-heading sm:text-5xl">
            Education & Experience
            <span className="text-primary">.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-paragraph sm:text-base">
            A little journey through what I've learned and where I've
            put my creativity into practice.
          </p>
        </motion.div>

        {/* Two columns */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-12">
          <TimelineColumn
            title="Education"
            icon={<FiBookOpen size={22} />}
            items={education}
            type="education"
          />

          <TimelineColumn
            title="Experience"
            icon={<FiBriefcase size={22} />}
            items={experiences}
            type="experience"
          />
        </div>
      </div>
    </section>
  );
}
