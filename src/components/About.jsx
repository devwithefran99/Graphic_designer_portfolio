
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiCheckCircle, FiMail } from "react-icons/fi";
import CvButton from "./CvButton";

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
      // pulled up into the empty strip Services keeps free for the bottom bar
      className="relative -mt-14 scroll-mt-4 px-4 pb-8 pt-0 sm:-mt-20 sm:scroll-mt-0 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 lg:grid-cols-2">

        {/* LEFT: Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="group relative flex min-h-[560px] flex-col overflow-hidden rounded-[28px] border border-line bg-card sm:min-h-[580px] lg:min-h-[730px] xl:min-h-[650px]"
        >
          {/* Glow behind the portrait */}
          <div className="absolute left-1/2 top-[42%] h-[65%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-[90px]" />

          {/* Portrait: takes the space left above the text, so the two never
              collide however many lines the text needs. */}
          <motion.div
            className="relative mt-[76px] min-h-[320px] flex-1 [mask-image:linear-gradient(to_top,transparent_3%,rgba(0,0,0,0.15)_11%,rgba(0,0,0,0.5)_21%,rgba(0,0,0,0.85)_32%,black_42%)]"
            animate={{ y: [0, -5, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Image
              src="/Image/hero_image.webp"
              alt="Ekram Husain"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="origin-bottom object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.035]"
            />
          </motion.div>

          {/* Small label */}
          <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-line bg-card/60 px-4 py-2 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            <span className="text-xs font-medium tracking-wide text-heading">
              DESIGNER & CREATIVE
            </span>
          </div>

          {/* Name */}
          <div className="relative -mt-8 p-6 pt-0 sm:p-9 sm:pt-0 xl:p-10 xl:pt-0">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-paragraph sm:tracking-[3px]">
              The person behind the pixels
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-heading sm:text-5xl xl:text-6xl">
              Ekram Husain<span className="text-primary">.</span>
            </h2>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-paragraph">
                Visual Designer · {location}
              </p>

              <div className="flex items-center gap-3">
                <CvButton />
                <a
                  href={`mailto:${contactEmail}`}
                  aria-label="Email Ekram Husain"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-heading transition-all duration-300 hover:border-primary hover:bg-primary hover:text-on-primary"
                >
                  <FiMail size={18} />
                </a>
              </div>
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
            className="rounded-[28px] border border-line bg-card p-6 sm:p-9 xl:p-10"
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
            className="flex-1 rounded-[28px] border border-line bg-card p-6 sm:p-9 xl:p-10"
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
