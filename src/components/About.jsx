
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiCheckCircle, FiArrowUpRight } from "react-icons/fi";

const roles = [
  {
    company: "Wiki Tech BD",
    position: "UI Designer",
    mark: "W",
    color: "bg-rose-500",
  },
  {
    company: "Marketian Agency",
    position: "Graphics Designer",
    mark: "M",
    color: "bg-neutral-950",
  },
];

const tools = ["Figma", "Photoshop", "Illustrator", "Adobe XD"];

const DEFAULT_EMAIL = "ekramhusain60@gmail.com";
const DEFAULT_LOCATION = "Chattogram, Bangladesh";

export default function About({
  contactEmail = DEFAULT_EMAIL,
  location = DEFAULT_LOCATION,
}) {
  return (
    <section
      id="about"
      className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 lg:grid-cols-2">

        {/* LEFT: Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="group relative min-h-[480px] overflow-hidden rounded-[28px] border border-line bg-card sm:min-h-[580px] lg:min-h-[650px]"
        >
          {/* Portrait image */}
          <motion.div
            className="absolute inset-0"
            animate={{ y: [0, -5, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Image
              src="/Image/hero_image.png"
              alt="Ekram Hossen"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.035]"
            />
          </motion.div>

          {/* Image overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />

          {/* Small label */}
          <div className="absolute left-7 top-7 flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-4 py-2 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            <span className="text-xs font-medium tracking-wide text-white">
              DESIGNER & CREATIVE
            </span>
          </div>

          {/* Name */}
          <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-white/65">
              The person behind the pixels
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Ekram Hossen<span className="text-primary">.</span>
            </h2>

            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="text-sm text-white/75">
                Visual Designer · {location}
              </p>

              <a
                href={`mailto:${contactEmail}`}
                aria-label="Email Ekram Hossen"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 hover:border-primary hover:bg-primary"
              >
                <FiArrowUpRight size={20} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* RIGHT: Information */}
        <div className="flex flex-col gap-5">

          {/* About card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-[28px] border border-line bg-card p-7 sm:p-9 lg:p-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl">
                About Me
              </h2>

              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <FiCheckCircle size={16} />
                Open to work
              </span>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-8 text-paragraph">
              Born and raised in {location}. I’m a visual designer who enjoys
              turning ideas into clear and meaningful visuals. Outside of
              design, I like exploring new creative trends, photography, and
              finding inspiration in everyday life.
            </p>
          </motion.div>

          {/* Experience and tools card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-1 rounded-[28px] border border-line bg-card p-7 sm:p-9 lg:p-10"
          >
            {/* Roles */}
            <h3 className="mb-6 text-lg font-bold text-heading">
              Latest Roles
            </h3>

            <div className="space-y-5">
              {roles.map((role) => (
                <div key={role.company} className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${role.color} text-lg font-bold text-white`}
                  >
                    {role.mark}
                  </div>

                  <div>
                    <h4 className="font-bold text-heading">
                      {role.position}
                    </h4>
                    <p className="mt-1 text-sm text-paragraph">
                      {role.company}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="my-7 border-t border-line" />

            {/* Tools */}
            <h3 className="mb-5 text-lg font-bold text-heading">
              Main Apps
            </h3>

            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="text-sm font-medium text-paragraph transition-colors duration-300 hover:text-primary"
                >
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
