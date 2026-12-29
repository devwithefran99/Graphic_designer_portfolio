"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiCheck,
  FiClock,
  FiCopy,
  FiMail,
  FiMapPin,
  FiSend,
} from "react-icons/fi";
import {
  FaBehance,
  FaFacebookF,
  FaLinkedinIn,
  FaPinterestP,
  FaWhatsapp,
} from "react-icons/fa6";
import { SOCIAL_LINKS } from "@/data/socials";

/* ------------------------------------------------------------------ */
/*  Contact config — defaults, overridden from dashboard settings     */
/* ------------------------------------------------------------------ */
const DEFAULT_EMAIL = "ekramhusain60@gmail.com";
const DEFAULT_LOCATION = "Chattogram, Bangladesh";

const socials = [
  { name: "WhatsApp", href: SOCIAL_LINKS.whatsapp, Icon: FaWhatsapp },
  { name: "Facebook", href: SOCIAL_LINKS.facebook, Icon: FaFacebookF },
  { name: "LinkedIn", href: SOCIAL_LINKS.linkedin, Icon: FaLinkedinIn },
  { name: "Behance", href: SOCIAL_LINKS.behance, Icon: FaBehance },
  { name: "Pinterest", href: SOCIAL_LINKS.pinterest, Icon: FaPinterestP },
].filter((social) => social.href);

const projectTypes = [
  "Brand Identity",
  "UI/UX Design",
  "Social Media",
  "Something Else",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const emptyForm = { name: "", email: "", message: "" };

function validate(values) {
  const next = {};

  if (!values.name.trim()) {
    next.name = "Please tell me your name.";
  }

  if (!values.email.trim()) {
    next.email = "An email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    next.email = "That email doesn't look right.";
  }

  if (!values.message.trim()) {
    next.message = "A few words about your project helps.";
  } else if (values.message.trim().length < 10) {
    next.message = "Could you share a little more detail?";
  }

  return next;
}

export default function Contact({
  contactEmail = DEFAULT_EMAIL,
  location = DEFAULT_LOCATION,
}) {
  const EMAIL = contactEmail;
  const LOCATION = location;

  const [form, setForm] = useState(emptyForm);
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState(false);

  const copyTimer = useRef(null);

  useEffect(() => {
    return () => clearTimeout(copyTimer.current);
  }, []);

  const updateField = (field) => (event) => {
    const { value } = event.target;

    setForm((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");

    const company = event.currentTarget.elements.company?.value || "";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, projectType, company }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Could not send your message.");
      }

      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrors({ submit: error.message || "Could not send your message." });
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setProjectType(projectTypes[0]);
    setErrors({});
    setStatus("idle");
  };

  const fieldClass = (field) =>
    `w-full rounded-xl border bg-page px-4 py-3 text-base text-heading sm:py-3.5 sm:text-sm placeholder:text-paragraph/50 transition-all duration-300 focus:outline-none focus:ring-4 ${
      errors[field]
        ? "border-red-400/70 focus:border-red-400 focus:ring-red-400/10"
        : "border-line focus:border-primary focus:ring-primary/10"
    }`;

  const labelClass =
    "mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-paragraph";

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-primary/10 blur-[130px]" />

        <div className="absolute -right-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-primary/15 blur-[140px]" />

        <div className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06] [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:70px_70px]" />
      </div>

      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col justify-between gap-6 lg:mb-10 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[3px] text-primary sm:tracking-[4px]">
              <span className="h-px w-8 bg-primary" />
              GET IN TOUCH
            </p>

            <h2 className="section-title">
              Let&apos;s Talk<span className="text-primary">.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-paragraph sm:text-base lg:text-right">
            Whether it&apos;s a brand, a product, or a fresh idea — I&apos;d
            love to hear about it.
          </p>
        </motion.div>

        {/* Contact layout */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[0.92fr_1.08fr]">

          {/* ================= INFO PANEL ================= */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#0f766e] via-[#115e59] to-[#0b3f3b] p-5 text-white min-[380px]:p-6 shadow-2xl shadow-primary/20 sm:p-9 lg:p-10"
          >
            {/* Panel decoration */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-[70px]" />

            <div className="pointer-events-none absolute -bottom-24 -left-16 h-60 w-60 rounded-full bg-black/25 blur-[90px]" />

            <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:56px_56px]" />

            <motion.span
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute right-7 top-7 text-2xl text-white/25 max-[379px]:hidden"
            >
              ✳
            </motion.span>

            <div className="relative z-10 flex h-full flex-col">

              {/* Availability */}
              <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
                </span>

                <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/80 sm:tracking-[0.16em]">
                  Available for new projects
                </span>
              </div>

              {/* Intro */}
              <h3 className="mt-7 text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl">
                Have an idea?
                <br />
                <span className="text-emerald-200/90">
                  Let&apos;s make it real.
                </span>
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-7 text-white/70">
                Share a few details about what you have in mind. I&apos;ll get
                back to you with thoughts, questions, and next steps.
              </p>

              {/* Details */}
              <div className="mb-7 mt-8 space-y-3">

                {/* Email */}
                <div className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 sm:gap-4 sm:p-4 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.1]">
                  <span className="grid h-10 w-10 shrink-0 sm:h-11 sm:w-11 place-items-center rounded-xl bg-white/10 text-white transition-transform duration-300 group-hover:-rotate-6">
                    <FiMail size={19} />
                  </span>

                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">
                      Email
                    </p>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="mt-1 block text-[13px] font-semibold [overflow-wrap:anywhere] sm:text-sm text-white transition-colors hover:text-emerald-200"
                    >
                      {EMAIL}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    className="relative ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/5 text-white/70 transition-all duration-300 hover:border-white/40 hover:bg-white/15 hover:text-white"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copied ? "check" : "copy"}
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        transition={{ duration: 0.2 }}
                        className="grid place-items-center"
                      >
                        {copied ? <FiCheck size={15} /> : <FiCopy size={14} />}
                      </motion.span>
                    </AnimatePresence>

                    <span
                      className={`pointer-events-none absolute -top-9 right-0 whitespace-nowrap rounded-md bg-black/70 px-2 py-1 text-[10px] font-medium text-white backdrop-blur-sm transition-all duration-300 ${
                        copied
                          ? "translate-y-0 opacity-100"
                          : "translate-y-1 opacity-0"
                      }`}
                    >
                      Copied!
                    </span>
                  </button>
                </div>

                {/* Location */}
                <div className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 sm:gap-4 sm:p-4 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.1]">
                  <span className="grid h-10 w-10 shrink-0 sm:h-11 sm:w-11 place-items-center rounded-xl bg-white/10 text-white transition-transform duration-300 group-hover:-rotate-6">
                    <FiMapPin size={19} />
                  </span>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">
                      Based in
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {LOCATION}
                    </p>
                  </div>
                </div>

                {/* Response time */}
                <div className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 sm:gap-4 sm:p-4 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.1]">
                  <span className="grid h-10 w-10 shrink-0 sm:h-11 sm:w-11 place-items-center rounded-xl bg-white/10 text-white transition-transform duration-300 group-hover:-rotate-6">
                    <FiClock size={19} />
                  </span>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">
                      Response time
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Within 24 hours · GMT+6
                    </p>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-7 sm:pt-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">
                  Follow along
                </p>

                <div className="flex items-center gap-2">
                  {socials.map(({ name, href, Icon }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/5 text-white/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/15 hover:text-white"
                    >
                      <Icon size={15} />
                    </a>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>

          {/* ================= FORM PANEL ================= */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative rounded-[28px] border border-line bg-card p-5 shadow-xl shadow-black/5 min-[380px]:p-6 sm:p-9 lg:p-10"
          >
            <AnimatePresence mode="wait" initial={false}>
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="flex min-h-[420px] flex-col items-center justify-center px-2 py-10 text-center sm:min-h-[520px]"
                >
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 15,
                      delay: 0.1,
                    }}
                    className="relative grid h-20 w-20 place-items-center rounded-full bg-primary/10 text-primary"
                  >
                    <span className="absolute inset-0 rounded-full border border-primary/20" />
                    <span className="absolute inset-2 rounded-full border border-primary/10" />
                    <FiCheck size={38} strokeWidth={2.5} />
                  </motion.div>

                  <h3 className="mt-7 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                    Message sent!
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-paragraph">
                    Thanks{form.name ? `, ${form.name.trim().split(" ")[0]}` : ""} —
                    your message is on its way. I&apos;ll get back to you within
                    24 hours.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="rounded-xl bg-primary px-5 py-3 text-sm font-bold text-on-primary shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-hover"
                    >
                      Send another message
                    </button>

                    <a
                      href={`mailto:${EMAIL}`}
                      className="rounded-xl border border-line bg-page px-5 py-3 text-sm font-semibold text-heading transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                    >
                      Email me directly
                    </a>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* Form header */}
                  <div className="mb-7 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-heading sm:text-2xl">
                        Tell me about your project
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-paragraph">
                        Fill in the details and let&apos;s start the
                        conversation.
                      </p>
                    </div>

                    <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary sm:grid">
                      <FiMail size={21} />
                    </span>
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="space-y-5">

                    {/* Honeypot — hidden from humans, filled by bots */}
                    <input
                      type="text"
                      name="company"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />

                    {/* Name + email */}
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className={labelClass}>
                          Your Name
                        </label>

                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          maxLength={120}
                          placeholder="Jane Doe"
                          value={form.name}
                          onChange={updateField("name")}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "name-error" : undefined}
                          className={fieldClass("name")}
                        />

                        {errors.name && (
                          <p
                            id="name-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-red-500"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className={labelClass}>
                          Email Address
                        </label>

                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          maxLength={160}
                          placeholder="jane@studio.com"
                          value={form.email}
                          onChange={updateField("email")}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "email-error" : undefined}
                          className={fieldClass("email")}
                        />

                        {errors.email && (
                          <p
                            id="email-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-red-500"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Project type */}
                    <fieldset>
                      <legend className={labelClass}>What do you need?</legend>

                      <div className="flex flex-wrap gap-2">
                        {projectTypes.map((type) => {
                          const isActive = projectType === type;

                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setProjectType(type)}
                              aria-pressed={isActive}
                              className={`rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-300 ${
                                isActive
                                  ? "border-primary bg-primary text-on-primary shadow-md shadow-primary/20"
                                  : "border-line bg-page text-paragraph hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className={labelClass}>
                        Project Details
                      </label>

                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        maxLength={5000}
                        placeholder="Tell me about your goals, timeline, and anything that inspires the idea…"
                        value={form.message}
                        onChange={updateField("message")}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "message-error" : undefined
                        }
                        className={`${fieldClass("message")} resize-none`}
                      />

                      {errors.message && (
                        <p
                          id="message-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-red-500"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {errors.submit && (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm font-medium text-red-500"
                      >
                        {errors.submit}
                      </p>
                    )}

                    {/* Submit */}
                    <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
                      <motion.button
                        type="submit"
                        disabled={status === "sending"}
                        whileHover={status === "sending" ? undefined : { y: -2 }}
                        whileTap={status === "sending" ? undefined : { scale: 0.98 }}
                        className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-primary px-6 py-4 text-sm font-bold text-on-primary shadow-xl shadow-primary/25 transition-all duration-300 hover:bg-primary-hover hover:shadow-primary/40 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:flex-1"
                      >
                        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                        {status === "sending" ? (
                          <>
                            <span className="relative h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                            <span className="relative">Sending…</span>
                          </>
                        ) : (
                          <>
                            <span className="relative">Send Message</span>
                            <FiSend
                              size={16}
                              className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                            />
                          </>
                        )}
                      </motion.button>

                      <p className="text-[11px] leading-5 text-paragraph/70 sm:max-w-[165px]">
                        No spam — your details are only used to reply.
                      </p>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
