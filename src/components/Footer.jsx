"use client";

import { motion } from "framer-motion";
import {
  FiArrowUp,
  FiArrowUpRight,
  FiClock,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import { FaBehance, FaDribbble, FaLinkedinIn } from "react-icons/fa6";

/* ------------------------------------------------------------------ */
/*  Footer config — defaults, overridden from dashboard settings      */
/* ------------------------------------------------------------------ */
const DEFAULT_EMAIL = "ekramhusain60@gmail.com";
const DEFAULT_LOCATION = "Chattogram, Bangladesh";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Work", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const serviceLinks = [
  "Brand Identity",
  "UI/UX Design",
  "Social Media",
  "Web Design",
];

const socials = [
  { name: "Behance", href: "https://behance.net", Icon: FaBehance },
  { name: "Dribbble", href: "https://dribbble.com", Icon: FaDribbble },
  { name: "LinkedIn", href: "https://linkedin.com", Icon: FaLinkedinIn },
];

const fade = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function ColumnHeading({ children }) {
  return (
    <h3 className="mb-5 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-heading">
      <span className="h-1 w-1 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
      {children}
    </h3>
  );
}

export default function Footer({
  contactEmail = DEFAULT_EMAIL,
  location = DEFAULT_LOCATION,
}) {
  const EMAIL = contactEmail;
  const LOCATION = location;

  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-gradient-to-b from-transparent to-secondary/25 dark:to-secondary/30">

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />

        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />

        <div className="absolute inset-0 opacity-[0.025] dark:opacity-[0.05] [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:80px_80px]" />
      </div>

      {/* Top accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">

        {/* ================= CTA BAND ================= */}
        <div className="flex flex-col gap-9 border-b border-line/70 py-12 lg:flex-row lg:items-end lg:justify-between lg:py-16">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fade}
          >
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[4px] text-primary">
              <span className="h-px w-8 bg-primary" />
              Open for collaborations
            </p>

            <h2 className="max-w-3xl text-4xl font-black leading-[1.04] tracking-[-0.04em] text-heading sm:text-5xl lg:text-6xl">
              Let&apos;s create something
              <br className="hidden sm:block" />{" "}
              <span className="bg-gradient-to-r from-primary via-teal-500 to-cyan-400 bg-clip-text text-transparent">
                worth remembering.
              </span>
            </h2>
          </motion.div>

          <motion.a
            href="#contact"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fade}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex w-fit items-center gap-4 rounded-2xl border border-line bg-card/80 p-3 pr-5 shadow-lg shadow-black/5 backdrop-blur-sm transition-colors duration-300 hover:border-primary/40"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-on-primary shadow-lg shadow-primary/25 transition-transform duration-300 group-hover:-rotate-6">
              <FiArrowUpRight size={20} />
            </span>

            <span>
              <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-paragraph/60">
                Have a project?
              </span>
              <span className="mt-0.5 block text-sm font-bold text-heading transition-colors duration-300 group-hover:text-primary">
                Start a conversation
              </span>
            </span>
          </motion.a>
        </div>

        {/* ================= MAIN GRID ================= */}
        <div className="grid grid-cols-1 gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_0.8fr_0.8fr_1.15fr] lg:gap-10 lg:py-12">

          {/* Brand */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fade}
            className="sm:col-span-2 lg:col-span-1"
          >
            <a
              href="#home"
              aria-label="Ekram — Graphic & UX/UI Designer"
              className="group inline-flex items-center gap-3"
            >
              <span className="relative grid h-12 w-12 place-items-center overflow-hidden rounded-[14px] bg-gradient-to-br from-primary to-primary-hover text-on-primary shadow-lg shadow-primary/25 ring-1 ring-inset ring-white/25 transition-all duration-500 group-hover:-rotate-6 group-hover:scale-105">
                <span className="font-display text-xl font-extrabold leading-none tracking-tighter">
                  E
                </span>
                <span className="pointer-events-none absolute -right-2 -top-2 h-5 w-5 rounded-full bg-white/20 blur-[2px]" />
              </span>

              <span className="flex flex-col justify-center leading-none">
                <span className="font-display text-lg font-bold tracking-tight text-heading">
                  Ekram<span className="text-primary">.</span>
                </span>
                <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-paragraph/70">
                  Graphic &amp; UX/UI Designer
                </span>
              </span>
            </a>

            <p className="mt-6 max-w-xs text-sm leading-7 text-paragraph">
              Designing brands, interfaces, and digital experiences with
              clarity, purpose, and a little bit of magic.
            </p>

            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-paragraph">
                Available for freelance
              </span>
            </div>

            <div className="mt-7 flex items-center gap-2">
              {socials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card/70 text-paragraph transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary-hover"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Explore */}
          <motion.nav
            aria-label="Footer navigation"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fade}
          >
            <ColumnHeading>Explore</ColumnHeading>

            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-paragraph transition-colors duration-300 hover:text-primary"
                  >
                    <span className="h-1 w-1 rounded-full bg-line transition-colors duration-300 group-hover:bg-primary" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Services */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fade}
          >
            <ColumnHeading>Services</ColumnHeading>

            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="group inline-flex items-center gap-2 text-sm text-paragraph transition-colors duration-300 hover:text-primary"
                  >
                    <span className="h-1 w-1 rounded-full bg-line transition-colors duration-300 group-hover:bg-primary" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fade}
            className="sm:col-span-2 lg:col-span-1"
          >
            <ColumnHeading>Get in touch</ColumnHeading>

            <a
              href={`mailto:${EMAIL}`}
              className="group flex items-start gap-3"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-card/70 text-primary transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary group-hover:text-on-primary">
                <FiMail size={16} />
              </span>

              <span className="min-w-0">
                <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-paragraph/60">
                  Email
                </span>
                <span className="mt-1 block break-all text-sm font-semibold text-heading transition-colors duration-300 group-hover:text-primary">
                  {EMAIL}
                </span>
              </span>
            </a>

            <div className="mt-5 space-y-3.5 border-t border-line/70 pt-5">
              <div className="flex items-start gap-3">
                <FiMapPin size={15} className="mt-0.5 shrink-0 text-primary" />
                <p className="text-sm leading-6 text-paragraph">
                  {LOCATION}
                </p>
              </div>

              <div className="flex items-start gap-3">
                <FiClock size={15} className="mt-0.5 shrink-0 text-primary" />
                <p className="text-sm leading-6 text-paragraph">
                  Mon – Fri · 9AM – 6PM
                  <span className="ml-1 text-paragraph/60">(GMT+6)</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ================= WATERMARK ================= */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden"
        >
          <motion.p
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="whitespace-nowrap pb-4 text-center font-display text-[clamp(5rem,18vw,15rem)] font-black leading-[0.8] tracking-[-0.06em] text-heading/[0.045] dark:text-heading/[0.07]"
          >
            EKRAM<span className="text-primary/[0.14]">.</span>
          </motion.p>
        </div>
        </div>
      </div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="relative border-t border-line/70 bg-page/60 backdrop-blur-sm">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 py-6 sm:flex-row">

          <p className="text-xs text-paragraph/60">
            © 2026 Ekram Hossen. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-paragraph/50">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              {LOCATION.split(",")[0].trim()} · GMT+6
            </span>

            <span className="hidden h-4 w-px bg-line sm:block" />

            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.14em] text-paragraph/50 sm:block">
              Designed &amp; built with care
            </span>

            <a
              href="#home"
              aria-label="Back to top"
              className="group grid h-9 w-9 place-items-center rounded-full border border-line bg-card text-paragraph transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
            >
              <FiArrowUp
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
}
