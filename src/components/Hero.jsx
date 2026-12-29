"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  animate,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FiDownload } from "react-icons/fi";
import { CV } from "./CvButton";

/* ----------------------------- data ----------------------------- */

const roles = [
  "Graphic Designer",
  "UI/UX Designer",
  "Brand Storyteller",
  "Pixel Perfectionist",
];

const stats = [
  { to: 120, suffix: "+", label: "Projects" },
  { to: 30, suffix: "+", label: "Clients" },
  { to: 3, suffix: "yr", label: "Experience" },
];

const ease = [0.22, 1, 0.36, 1];

// Switch these to true if you ever want the movement back
const MOUSE_PARALLAX = false;
const SCROLL_PARALLAX = false;

/* --------------------------- helpers --------------------------- */

// typewriter: starts after `delay` seconds, one char per `speed` ms
function useTyped(text, delay = 0, speed = 110) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startT = setTimeout(() => setStarted(true), delay * 1000);
    return () => clearTimeout(startT);
  }, [delay]);

  useEffect(() => {
    if (!started || count >= text.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), speed);
    return () => clearTimeout(t);
  }, [started, count, text, speed]);

  return { shown: text.slice(0, count), started, done: count >= text.length };
}

function TypedWord({ text, typed, keepCursor = false, className = "" }) {
  const { shown, started, done } = typed;
  const showCursor = started && (!done || keepCursor);

  return (
    <span className="relative inline-grid">
      {/* invisible full word reserves the width so nothing shifts while typing */}
      <span aria-hidden className={`invisible ${className}`}>
        {text}
      </span>
      <span className={`absolute inset-0 text-left ${className}`}>
        {shown}
        {showCursor && (
          <span className="ml-[0.04em] inline-block h-[0.78em] w-[0.05em] translate-y-[0.06em] animate-pulse rounded-full bg-primary align-baseline [-webkit-text-stroke:0]" />
        )}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}

// mouse (-0.5..0.5) -> px offset for one depth layer
function useDepth(mx, my, dx, dy = dx) {
  const x = useTransform(mx, [-0.5, 0.5], [-dx, dx]);
  const y = useTransform(my, [-0.5, 0.5], [-dy, dy]);
  return { x, y };
}

function Counter({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => c.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

function Magnetic({ children, className = "", href, download }) {
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 14 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 14 });

  return (
    <motion.a
      href={href}
      download={download}
      style={{ x, y }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.95 }}
      className={className}
    >
      {children}
    </motion.a>
  );
}

function GlassChip({ children, className = "", style, delay = 0 }) {
  return (
    <motion.div style={style} className={`absolute z-30 ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1, y: [0, -14, 0] }}
        transition={{
          opacity: { delay: 1.2 + delay, duration: 0.6 },
          scale: { delay: 1.2 + delay, duration: 0.6, ease },
          y: { duration: 5 + delay * 2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="flex items-center gap-2 rounded-xl border border-white/20 bg-card/60 px-2.5 py-2 text-[10px] font-bold text-heading sm:gap-2.5 sm:rounded-2xl sm:px-4 sm:py-3 sm:text-xs shadow-2xl shadow-black/20 backdrop-blur-xl"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* spinning "available for work" badge; `id` keeps the SVG path unique */
function ContactBadge({ id, className = "", style }) {
  return (
    <motion.a
      href="#contact"
      aria-label="Contact me"
      style={style}
      className={`group absolute h-28 w-28 items-center justify-center rounded-full border border-primary/30 bg-card/70 shadow-2xl backdrop-blur-xl ${className}`}
    >
      <motion.svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <path id={id} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        {/* textLength = the circle's circumference, so the text never overlaps */}
        <text fontSize="8" fontWeight="700" className="fill-heading">
          <textPath href={`#${id}`} textLength="228" lengthAdjust="spacing">
            AVAILABLE FOR WORK • LET&apos;S TALK •
          </textPath>
        </text>
      </motion.svg>
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-xl text-on-primary transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110">
        ↗
      </span>
    </motion.a>
  );
}

/* ------------------------------ hero ------------------------------ */

export default function Hero() {
  const sectionRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [time, setTime] = useState("");

  useEffect(() => {
    const t = setInterval(() => setRoleIndex((p) => (p + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  /* mouse -> springs */
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 70, damping: 18 });
  const my = useSpring(rawY, { stiffness: 70, damping: 18 });

  const onMove = (e) => {
    if (!MOUSE_PARALLAX) return;
    const r = sectionRef.current?.getBoundingClientRect();
    if (!r) return;
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  /* depth layers (bigger number = closer to camera) */
  const dBack = useDepth(mx, my, -34, -22); // moves opposite -> feels far away
  const dRing = useDepth(mx, my, -14, -10);
  const dImg = useDepth(mx, my, 22, 14);
  const dFront = useDepth(mx, my, 60, 36);
  const dChipA = useDepth(mx, my, 90, 50);
  const dChipB = useDepth(mx, my, 70, 60);
  const dChipC = useDepth(mx, my, 110, 40);
  const dGlow = useDepth(mx, my, -50, -30);

  const rotY = useTransform(mx, [-0.5, 0.5], [-9, 9]);
  const rotX = useTransform(my, [-0.5, 0.5], [7, -7]);

  /* scroll */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, SCROLL_PARALLAX ? 120 : 0]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, SCROLL_PARALLAX ? 1.12 : 1]);

  /* typed middle text: CREATIVE (behind) -> DESIGNER (front) */
  const typedBack = useTyped("CREATIVE", 0.9, 120);
  const typedFront = useTyped("DESIGNER", 0.9 + 8 * 0.12 + 0.35, 120);

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative isolate flex min-h-screen flex-col overflow-hidden px-4 pt-10 sm:px-6 sm:pt-6 lg:px-8"
    >
      {/* ---------- atmosphere ---------- */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.07] [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_72%)]" />
        <div
          className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          }}
        />
      </div>

      {/* ---------- top meta bar ---------- */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease }}
        className="relative z-40 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 text-[10px] font-semibold uppercase tracking-[3px] text-paragraph/70"
      >
       
      </motion.div>

      {/* ---------- 3D STAGE ---------- */}
      <div className="relative mx-auto w-full max-w-7xl flex-1">
        <motion.div
          style={{ y: stageY, scale: stageScale, perspective: 1300 }}
          className="relative mx-auto h-[58svh] min-h-[420px] w-full max-w-6xl sm:h-[68vh] sm:min-h-[460px] lg:h-[calc(100svh-236px)] lg:max-h-[820px]"
        >
          {/* far glow */}
          <motion.div
            style={dGlow}
            className="absolute left-1/2 top-1/2 h-[70%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-[110px]"
          />

          {/* LAYER 1 — giant back word */}
          <motion.div
            style={dBack}
            className="pointer-events-none absolute inset-x-0 top-[3%] z-0 flex justify-center sm:top-[6%]"
          >
            <h1 className="select-none whitespace-nowrap bg-gradient-to-b from-heading to-heading/10 bg-clip-text text-[clamp(2.9rem,19vw,19rem)] font-black leading-none tracking-[-0.07em] text-transparent opacity-90">
              <TypedWord text="CREATIVE" typed={typedBack} />
            </h1>
          </motion.div>

          {/* orbit ring BEHIND subject */}
          <motion.div
            style={dRing}
            className="pointer-events-none absolute left-1/2 top-[56%] z-[5] -translate-x-1/2 -translate-y-1/2"
          >
            <div style={{ perspective: 900 }}>
              <motion.div
                animate={{ rotateZ: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                style={{ rotateX: 72 }}
                className="h-[min(84vw,640px)] w-[min(84vw,640px)] lg:h-[min(48vw,640px)] lg:w-[min(48vw,640px)] rounded-full border border-primary/40 [box-shadow:0_0_60px_-10px_var(--primary),inset_0_0_60px_-20px_var(--primary)]"
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_24px_6px_var(--primary)]" />
              </motion.div>
            </div>
          </motion.div>

          {/* LAYER 2 — the hero image, tilting in 3D */}
          <motion.div
            style={{ ...dImg, rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, y: 120, scale: 0.85, filter: "blur(18px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.5, delay: 0.35, ease }}
            className="absolute bottom-0 left-1/2 z-10 h-[96%] w-[min(100vw,560px)] -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-full w-full [mask-image:linear-gradient(to_top,transparent_3%,rgba(0,0,0,0.15)_11%,rgba(0,0,0,0.5)_21%,rgba(0,0,0,0.85)_32%,black_42%),linear-gradient(to_right,transparent,black_15%,black_87%,transparent)] [mask-composite:intersect]"
            >
              <Image
                src="/Image/hero_image.webp"
                alt="Creative Graphic and UI UX Designer"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 560px"
                className="object-contain object-bottom drop-shadow-[0_30px_60px_rgba(0,0,0,0.45)]"
              />
            </motion.div>
          </motion.div>

          {/* orbit ring IN FRONT (lower half only) = wraps around the subject */}
          <motion.div
            style={dRing}
            className="pointer-events-none absolute left-1/2 top-[56%] z-20 -translate-x-1/2 -translate-y-1/2 [mask-image:linear-gradient(to_bottom,transparent_50%,black_50%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_50%,black_50%)]"
          >
            <div style={{ perspective: 900 }}>
              <motion.div
                animate={{ rotateZ: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                style={{ rotateX: 72 }}
                className="h-[min(84vw,640px)] w-[min(84vw,640px)] lg:h-[min(48vw,640px)] lg:w-[min(48vw,640px)] rounded-full border-2 border-primary/70"
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_24px_6px_var(--primary)]" />
              </motion.div>
            </div>
          </motion.div>

          {/* LAYER 3 — front word, closest to camera */}
          <motion.div
            style={dFront}
            className="pointer-events-none absolute inset-x-0 bottom-[2%] z-30 flex justify-center sm:bottom-[4%]"
          >
            <h2 className="select-none whitespace-nowrap text-[clamp(2.5rem,14vw,14rem)] lg:text-[clamp(6rem,10vw,9.25rem)] font-black leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_var(--primary)] sm:[-webkit-text-stroke:2px_var(--primary)] [text-shadow:0_0_80px_color-mix(in_srgb,var(--primary)_35%,transparent)]">
              <TypedWord text="DESIGNER" typed={typedFront} keepCursor />
            </h2>
          </motion.div>

          {/* floating glass chips at different depths */}
          <GlassChip style={dChipA} className="left-0 top-[20%] sm:left-[3%] sm:top-[26%]">
            <span className="flex h-6 w-6 max-[359px]:hidden items-center justify-center rounded-md bg-primary text-xs text-on-primary sm:h-8 sm:w-8 sm:rounded-lg sm:text-base">✎</span>
            UI / UX Design
          </GlassChip>

          <GlassChip style={dChipB} delay={0.4} className="right-0 top-[40%] sm:right-[2%] sm:top-[38%]">
            <span className="flex h-6 w-6 max-[359px]:hidden items-center justify-center rounded-md bg-primary/15 text-xs text-primary sm:h-8 sm:w-8 sm:rounded-lg sm:text-base">◆</span>
            Brand Identity
          </GlassChip>

          <GlassChip style={dChipC} delay={0.8} className="left-[16%] top-[47%] hidden lg:block">
            <span className="flex h-6 w-6 max-[359px]:hidden items-center justify-center rounded-md bg-primary/15 text-xs text-primary sm:h-8 sm:w-8 sm:rounded-lg sm:text-base">✳</span>
            Motion
          </GlassChip>

          {/* contact badge (tablet; on desktop it sits next to the buttons) */}
          <ContactBadge
            id="badge-tablet"
            style={dChipA}
            className="bottom-[30%] right-[4%] z-40 hidden md:flex lg:hidden"
          />
        </motion.div>

        {/* ---------- side info (absolute on lg, stacked on mobile) ---------- */}
        <div
          className="relative z-40 mt-6 flex flex-col gap-8 sm:mt-8 lg:mt-0 lg:block"
        >
          {/* left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1, ease }}
            className="order-1 mx-auto max-w-sm text-center lg:absolute lg:bottom-full lg:left-0 lg:mx-0 lg:mb-6 lg:w-60 lg:max-w-none xl:w-72 lg:text-left"
          >
            <p className="flex items-center justify-center gap-3 text-[11px] lg:justify-start font-bold uppercase tracking-[4px] text-paragraph/70">
              <span className="h-px w-8 bg-primary" />
              Hello, I&apos;m
              <span className="h-px w-8 bg-primary lg:hidden" />
            </p>

            <div className="mt-4 flex min-h-9 items-center justify-center text-lg font-bold sm:text-xl lg:justify-start">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
                  transition={{ duration: 0.35 }}
                  className="text-primary"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            <p className="mt-3 text-sm leading-7 text-paragraph">
              Brands, interfaces and ideas, designed to be felt before they&apos;re
              understood. Obsessed with details nobody notices and everybody
              remembers.
            </p>
          </motion.div>

          {/* right: stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.1, ease }}
            className="order-3 grid grid-cols-3 gap-4 border-t border-line pt-6 text-center lg:absolute lg:bottom-full lg:right-0 lg:mb-6 lg:flex lg:flex-col lg:gap-4 lg:border-0 lg:pt-0 lg:text-right"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-black tracking-tight text-heading sm:text-5xl lg:text-4xl">
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[2px] text-paragraph/60">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.3, ease }}
            className="order-2 flex items-stretch gap-2.5 sm:flex-wrap sm:items-center sm:justify-center sm:gap-4 lg:relative lg:py-6"
          >
            <Magnetic
              href="#projects"
              className="group relative inline-flex flex-1 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-primary px-3 py-3 text-[13px] sm:flex-none sm:gap-4 sm:px-8 sm:py-5 sm:text-sm font-bold text-on-primary shadow-2xl shadow-primary/30 transition-colors hover:bg-primary-hover"
            >
              <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />
              <span className="relative">Explore My Work</span>
              <span className="relative flex h-6 w-6 max-[359px]:hidden sm:h-7 sm:w-7 items-center justify-center rounded-full bg-on-primary/15 transition-transform duration-300 group-hover:rotate-45">
                ↗
              </span>
            </Magnetic>

            <Magnetic
              href={CV.href}
              download={CV.fileName}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-primary/50 bg-card px-3 py-3 text-[13px] sm:flex-none sm:px-8 sm:py-5 sm:text-sm font-semibold text-heading transition-colors hover:border-primary hover:text-primary"
            >
              Download CV
              <FiDownload size={16} aria-hidden />
            </Magnetic>

            <ContactBadge
              id="badge-desktop"
              className="right-0 top-1/2 hidden -translate-y-1/2 lg:flex"
            />
          </motion.div>
        </div>
      </div>

      {/* ---------- marquee ---------- */}
      <div className="relative left-1/2 mt-6 w-screen -translate-x-1/2 overflow-hidden border-y border-line py-5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center whitespace-nowrap"
        >
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center">
              {["Visual Design", "Brand Identity", "UI / UX", "Motion", "Prototyping", "Art Direction"].map(
                (item, idx) => (
                  <div key={item} className="flex items-center">
                    <span
                      className={`px-8 text-3xl font-black uppercase tracking-tight sm:text-5xl ${
                        idx % 2
                          ? "text-primary"
                          : "text-transparent [-webkit-text-stroke:1px_var(--heading)] opacity-60"
                      }`}
                    >
                      {item}
                    </span>
                    <span className="text-2xl text-primary">✳</span>
                  </div>
                )
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}