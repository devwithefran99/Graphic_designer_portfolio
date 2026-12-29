"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion";
import { clients as defaultClients } from "@/data/clients";

/* ------------------------------------------------------------------ *
 *  WORKED WITH
 *  A continuous, scroll-reactive logo rail — no cards, no grid.
 *  The rows are pure motion values, so nothing re-renders while it runs.
 * ------------------------------------------------------------------ */

const ease = [0.22, 1, 0.36, 1];

const header = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const headerItem = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
};

/* one logo, no box, no border — just the mark + its name */
function LogoItem({ client, index }) {
  const Tag = client.href ? "a" : "div";
  const linkProps = client.href
    ? {
        href: client.href,
        target: client.href.startsWith("http") ? "_blank" : undefined,
        rel: client.href.startsWith("http")
          ? "noopener noreferrer"
          : undefined,
      }
    : {};

  return (
    <Tag
      {...linkProps}
      data-logo
      className="group relative flex w-[148px] shrink-0 flex-col items-center px-2 sm:w-[188px]"
    >
      {/* logo */}
      <div className="relative h-16 w-full sm:h-20">
        <Image
          src={client.logo}
          alt={`${client.name} logo`}
          fill
          sizes="(max-width: 640px) 148px, 188px"
          className="object-contain opacity-60 grayscale transition-[filter,opacity] duration-500 ease-out group-hover:opacity-100 group-hover:grayscale-0 group-data-lit:opacity-100 group-data-lit:grayscale-0 dark:opacity-75 dark:brightness-150 dark:group-hover:brightness-100 dark:group-data-lit:opacity-100 dark:group-data-lit:brightness-100"
          style={{ transform: `scale(${client.scale})` }}
        />
      </div>

      {/* name + sector (revealed on hover, or when lit on touch screens) */}
      <div className="mt-2 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-paragraph/80 transition-colors duration-500 group-hover:text-heading group-data-lit:text-heading">
          {client.name}
        </p>
        <p className="mt-1 h-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary opacity-0 transition-all duration-500 group-hover:opacity-100 group-data-lit:opacity-100">
          {client.sector}
        </p>
      </div>

      {/* tiny index / separator mark */}
      <span
        aria-hidden
        className="absolute -right-px top-8 select-none text-[12px] font-light leading-none text-line transition-colors duration-500 group-hover:text-primary/50 sm:top-10"
      >
        +
      </span>

      <span
        aria-hidden
        className="absolute left-0 top-2 text-[10px] font-bold tabular-nums tracking-widest text-paragraph/25"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
    </Tag>
  );
}

/* one endless row */
const MIN_TRACK_PX = 2600; // repeat the set until one copy is wider than a big screen
const ITEM_PX = 188;
const MAX_REPEAT = 12;
const TOUCH_SPEED = 0.6; // slower on touch, so each logo stays lit long enough to read

function MarqueeRow({ items, direction, baseSpeed, paused, active, reduced }) {
  const baseX = useMotionValue(0);

  /* A row may only have a few logos; repeat the set so the marquee never
     shows a gap at the end of the track on wide screens. */
  const repeat = Math.min(
    MAX_REPEAT,
    Math.max(
      1,
      Math.ceil(MIN_TRACK_PX / Math.max(1, items.length * ITEM_PX))
    )
  );

  const track = [];
  for (let copy = 0; copy < repeat; copy += 1) {
    track.push(...items);
  }

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3], {
    clamp: false,
  });

  /* x is a percentage of the doubled track, so one full copy = 50% */
  const x = useTransform(baseX, (value) => `${wrap(-50, 0, value)}%`);

  /* Touch screens have no hover: light up whichever logo is crossing the
     middle of the row. Set straight on the DOM, so nothing re-renders. */
  const rowRef = useRef(null);
  const touchRef = useRef(false);

  useEffect(() => {
    const row = rowRef.current;
    if (!row || !window.matchMedia("(hover: none)").matches) return;

    touchRef.current = true;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.toggleAttribute("data-lit", entry.isIntersecting);
        });
      },
      { root: row, rootMargin: "0px -49.5% 0px -49.5%" }
    );
    row
      .querySelectorAll("[data-logo]")
      .forEach((logo) => observer.observe(logo));

    return () => {
      touchRef.current = false;
      observer.disconnect();
    };
  }, [items.length, repeat]);

  const directionRef = useRef(1);
  const speedRef = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduced || !active) return;

    /* ease towards a near-stop while hovering */
    const target = paused ? 0.06 : 1;
    speedRef.current += (target - speedRef.current) * 0.07;

    const speed = baseSpeed * (touchRef.current ? TOUCH_SPEED : 1);
    let moveBy = direction * speed * speedRef.current * (delta / 1000);

    /* page scroll gives the rail a little extra momentum */
    const velocity = velocityFactor.get();
    if (velocity < 0) directionRef.current = -1;
    else if (velocity > 0) directionRef.current = 1;

    moveBy += directionRef.current * moveBy * velocity;

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div
      ref={rowRef}
      className="relative flex h-[136px] items-center overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] sm:h-[156px]"
    >
      <motion.div className="flex w-max will-change-transform" style={{ x }}>
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
            className="flex shrink-0 items-center"
          >
            {track.map((client, index) => (
              <LogoItem
                key={`${copy}-${index}`}
                client={client}
                index={index % items.length}
              />
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function WorkWith({ clients }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { margin: "200px" });
  const reduced = useReducedMotion();

  /* hover anywhere on the rail gently slows both rows */
  const [paused, setPaused] = useState(false);

  /* normalise whatever the admin sends */
  const source = Array.isArray(clients) ? clients : defaultClients;

  const items = source
    .filter((client) => client && (client.logo || client.src))
    .map((client, index) => ({
      id: client.id ?? `client-${index}`,
      name: client.name || client.title || `Client ${index + 1}`,
      sector: client.sector || "",
      logo: client.logo || client.src,
      href: client.href || "",
      scale: Number(client.scale) > 0 ? Number(client.scale) : 1,
      row:
        Number(client.row) === 1 || Number(client.row) === 2
          ? Number(client.row)
          : index % 2 === 0
            ? 1
            : 2,
    }));

  if (!items.length) return null;

  const total = items.length;
  const totalLabel = String(total).padStart(2, "0");

  /* The dashboard assigns each logo to the top or bottom marquee. */
  const topRow = items.filter((client) => client.row === 1);
  const bottomRow = items.filter((client) => client.row === 2);

  return (
    <section
      id="clients"
      ref={sectionRef}
      aria-labelledby="clients-heading"
      className="relative overflow-hidden border-y border-line/70 pb-5 pt-8 sm:py-12 lg:py-16"
    >
      {/* ---------- quiet background ---------- */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-primary/[0.07] blur-[130px]" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-primary/[0.05] blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06] [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      </div>

      {/* ---------- heading ---------- */}
      <div className="px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={header}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto max-w-7xl"
      >
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <motion.p
              variants={headerItem}
              className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[3px] text-primary sm:tracking-[4px]"
            >
              <span className="h-px w-8 bg-primary" />
              Client Roster
            </motion.p>

            <motion.h2
              id="clients-heading"
              variants={headerItem}
              className="section-title"
            >
              Worked<span className="text-primary"> With.</span>
            </motion.h2>
          </div>

          <motion.div
            variants={headerItem}
            className="flex items-center gap-6 lg:border-l lg:border-line lg:pl-10"
          >
            <span className="text-5xl font-black leading-[0.8] tracking-[-0.06em] text-heading sm:text-6xl">
              {totalLabel}
              <span className="text-primary">.</span>
            </span>

            <div className="max-w-[250px] border-l border-line pl-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary sm:text-[10px]">
                Brands &amp; Businesses
              </p>
              <p className="mt-2 text-xs leading-6 text-paragraph sm:text-sm">
                A few of the teams I&apos;ve had the pleasure to design
                for — across food, property, hospitality and more.
              </p>
            </div>
          </motion.div>
        </div>
        </motion.div>
      </div>

      {/* ---------- rails ---------- */}
      <div
        className="relative mt-8 lg:mt-10"
        // mouse only: a tap would otherwise leave the rows stuck in slow motion
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        {topRow.length > 0 && (
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease }}
          >
            <MarqueeRow
              items={topRow}
              direction={1}
              baseSpeed={1.9}
              paused={paused}
              active={isInView}
              reduced={reduced}
            />
          </motion.div>
        )}

        {topRow.length > 0 && bottomRow.length > 0 && (
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="relative mx-auto flex max-w-7xl items-center gap-4">
              <span className="h-px flex-1 bg-line/80" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-paragraph/40">
                Selected Collaborations
              </span>
              <span className="h-px flex-1 bg-line/80" />
            </div>
          </div>
        )}

        {bottomRow.length > 0 && (
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease, delay: 0.08 }}
          >
            <MarqueeRow
              items={bottomRow}
              direction={-1}
              baseSpeed={1.55}
              paused={paused}
              active={isInView}
              reduced={reduced}
            />
          </motion.div>
        )}
      </div>

      {/* ---------- footnote ---------- */}
      <div className="mt-8 px-4 sm:mt-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-paragraph/60 [@media(hover:hover)]:block">
            Hover to take a closer look
          </p>

          <a
            href="#contact"
            className="group flex items-center gap-3 py-2 text-sm font-bold text-primary"
          >
            Let&apos;s add yours
            <span className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
