
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const roles = [
  "Graphic Designer",
  "UI/UX Designer",
  "Visual Creator",
  "Creative Thinker",
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13 },
  },
};

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  // Change designer role
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden px-4 pb-16  sm:px-6 lg:px-8 lg:pt-10"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />

        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-primary/15 blur-[130px]" />

        <div className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06] [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:70px_70px]" />
      </div>

      <div className="mx-auto max-w-7xl">

        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">

          {/* LEFT CONTENT */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="relative z-10 order-2 lg:order-1"
          >

            {/* Availability */}
            <motion.div
              variants={fadeUp}
              className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-primary/5 px-4 py-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>

              <span className="text-[10px] font-semibold uppercase tracking-[2px] text-paragraph">
                Available for new projects
              </span>
            </motion.div>

            {/* Heading */}
            <motion.div variants={fadeUp}>
              <p className="mb-4 text-sm font-medium tracking-wide text-paragraph/70">
                HELLO, I&apos;M A CREATIVE DESIGNER
              </p>

              <h3 className="max-w-3xl text-[clamp(3rem,7vw,6rem)] font-black leading-[0.98] tracking-[-0.065em] text-heading">
                Ideas into
                <br />

                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-primary via-teal-500 to-cyan-400 bg-clip-text text-transparent">
                    Visual
                  </span>

                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="absolute -bottom-2 left-0 h-1.5 w-full origin-left rounded-full bg-primary/40"
                  />
                </span>

                <br />
                Experiences.
              </h3>
            </motion.div>

            {/* Animated role */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex min-h-9 items-center gap-2 text-base font-semibold sm:text-lg"
            >
              <span className="text-paragraph/60">
                Specializing in
              </span>

              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 12, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(5px)" }}
                  transition={{ duration: 0.35 }}
                  className="text-primary"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-lg text-sm leading-8 text-paragraph sm:text-base"
            >
              I transform ideas into meaningful visual experiences.
              From eye-catching graphics to intuitive digital interfaces,
              I design with creativity, purpose, and attention to detail.
            </motion.p>

            {/* CTA */}
            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -5, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group flex items-center gap-4 rounded-xl bg-primary px-6 py-4 text-sm font-bold text-white shadow-xl shadow-primary/20 transition-shadow hover:shadow-primary/40"
              >
                Explore My Work

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:rotate-45">
                  ↗
                </span>
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -4 }}
                className="flex items-center gap-2 rounded-xl border border-line bg-card/60 px-6 py-4 text-sm font-semibold text-heading transition-colors hover:border-primary hover:text-primary"
              >
                Let&apos;s Talk
                <span>→</span>
              </motion.a>
            </motion.div>

            {/* Expertise */}
            <motion.div
              variants={fadeUp}
              className="mt-12 border-t border-line pt-7"
            >
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[2px] text-paragraph/50">
                What I Do
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "Brand Identity",
                  "Graphic Design",
                  "UI/UX Design",
                  "Prototyping",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-line bg-card/70 px-3.5 py-2 text-xs font-medium text-paragraph transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div
            initial={{ opacity: 0, x: 70, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative order-1 mx-auto w-full max-w-[480px] lg:order-2 lg:ml-auto"
          >

            {/* Main image frame */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative"
            >

              {/* Back decoration */}
              <div className="absolute -right-5 -top-5 h-full w-full rounded-[2rem] border border-primary/30 sm:-right-7 sm:-top-7" />

              <div className="absolute -bottom-5 -left-5 h-full w-full rounded-[2rem] bg-gradient-to-br from-primary/20 to-secondary/50 blur-sm" />

              {/* Image */}
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-card shadow-2xl shadow-primary/10">

                <Image
                  src="/Image/hero_image.png"
                  alt="Creative Graphic and UI UX Designer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 480px"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071b19]/75 via-transparent to-transparent" />

                {/* Image bottom text */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <p className="text-[10px] font-semibold uppercase tracking-[3px] text-white/60">
                    THE CREATIVE MIND
                  </p>

                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Think. Create.
                    <br />
                    Inspire.
                  </h2>
                </div>

                {/* Top corner */}
                <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/15 text-xl text-white backdrop-blur-xl">
                  ✳
                </div>
              </div>
            </motion.div>

            {/* Floating design card */}
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-7 top-[17%] z-20 hidden rounded-2xl border border-line bg-card/90 p-4 shadow-2xl shadow-black/10 backdrop-blur-xl sm:block md:-left-12"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary">
                  ✎
                </div>

                <div>
                  <p className="text-xs font-bold text-heading">
                    Creative Design
                  </p>
                  <p className="mt-1 text-[10px] text-paragraph">
                    Made with purpose
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Floating UI card */}
            <motion.div
              animate={{ y: [0, 10, 0], rotate: [0, -2, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-3 bottom-[20%] z-20 hidden rounded-2xl border border-line bg-card/90 p-4 shadow-2xl shadow-black/10 backdrop-blur-xl sm:block md:-right-10"
            >
              <p className="text-[9px] font-bold uppercase tracking-[2px] text-paragraph/60">
                Design Process
              </p>

              <div className="mt-3 flex gap-1.5">
                <span className="h-2 w-8 rounded-full bg-primary" />
                <span className="h-2 w-5 rounded-full bg-primary/40" />
                <span className="h-2 w-5 rounded-full bg-primary/20" />
              </div>

              <p className="mt-2 text-xs font-bold text-heading">
                Concept → Creation
              </p>
            </motion.div>

            {/* Small floating badge */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -bottom-8 left-[15%] z-20 flex h-20 w-20 items-center justify-center rounded-full border border-primary/30 bg-card shadow-xl"
            >
              <div className="text-center">
                <span className="text-2xl text-primary">✳</span>
                <p className="text-[7px] font-bold tracking-widest text-paragraph">
                  CREATE
                </p>
              </div>
            </motion.div>

            {/* Side label */}
            <div className="absolute -right-3 top-5 z-20 hidden -translate-y-full rotate-90 origin-right text-[9px] font-bold tracking-[4px] text-primary/70 xl:block">
              CREATIVE STUDIO / 01
            </div>
          </motion.div>
        </div>

        {/* Bottom marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 overflow-hidden border-y border-line py-5"
        >
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex w-max items-center gap-10 whitespace-nowrap"
          >
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center gap-10">
                {[
                  "VISUAL DESIGN",
                  "BRAND IDENTITY",
                  "DIGITAL EXPERIENCE",
                  "CREATIVE THINKING",
                  "USER EXPERIENCE",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-10">
                    <span className="text-xs font-black tracking-[3px] text-paragraph/50 sm:text-sm">
                      {item}
                    </span>
                    <span className="text-lg text-primary">✳</span>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
