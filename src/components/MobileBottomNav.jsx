"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  FaBehance,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaWhatsapp,
} from "react-icons/fa6";
import { SOCIAL_LINKS } from "@/data/socials";

/* ------------------------------------------------------------------ */
/*  Config — edit these values, the UI updates automatically           */
/*  (later you can feed `items` from the admin panel instead)          */
/* ------------------------------------------------------------------ */

const DEFAULT_ITEMS = [
  { name: "WhatsApp", icon: "whatsapp", href: SOCIAL_LINKS.whatsapp },
  { name: "Facebook", icon: "facebook", href: SOCIAL_LINKS.facebook },
  { name: "LinkedIn", icon: "linkedin", href: SOCIAL_LINKS.linkedin },
  { name: "Behance", icon: "behance", href: SOCIAL_LINKS.behance },
  { name: "Pinterest", icon: "pinterest", href: SOCIAL_LINKS.pinterest },
];

const ICONS = {
  whatsapp: FaWhatsapp,
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  behance: FaBehance,
  instagram: FaInstagram,
  pinterest: FaPinterestP,
};

const ease = [0.22, 1, 0.36, 1];

const BAR_H = 66;
const BUBBLE = 52;
const HALF = 36; // half width of the cut-out
const DEPTH = 32; // depth of the cut-out
const RADIUS = 18;
const SIDE = 18;

const isExternal = (href) => /^https?:\/\//i.test(href);

/** Bar outline with a curved cut-out centred on `cx`. */
function notchPath(cx, w) {
  const l = cx - HALF;
  const r = cx + HALF;

  return [
    `M0 ${RADIUS}`,
    `Q0 0 ${RADIUS} 0`,
    `H${l}`,
    `C${l + 16} 0 ${cx - 22} ${DEPTH} ${cx} ${DEPTH}`,
    `C${cx + 22} ${DEPTH} ${r - 16} 0 ${r} 0`,
    `H${w - RADIUS}`,
    `Q${w} 0 ${w} ${RADIUS}`,
    `V${BAR_H - RADIUS}`,
    `Q${w} ${BAR_H} ${w - RADIUS} ${BAR_H}`,
    `H${RADIUS}`,
    `Q0 ${BAR_H} 0 ${BAR_H - RADIUS}`,
    "Z",
  ].join(" ");
}

/**
 * Floating bottom navbar (all screen sizes).
 * - Hover (mouse) or tap/click moves the bubble to that item.
 * - Click / tap opens the link.
 * - Stays hidden over the hero, so it never covers the hero buttons.
 */
export default function MobileBottomNav({ items = DEFAULT_ITEMS }) {
  const list = items.filter((item) => item?.href && ICONS[item.icon]);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  const ref = useRef(null);
  const first = useRef(true);
  const width = useMotionValue(0);
  const centre = useSpring(0, { stiffness: 230, damping: 22, mass: 0.9 });
  const count = list.length;

  const path = useTransform([centre, width], ([c, w]) => notchPath(c, w));
  const bubbleX = useTransform(centre, (c) => c - BUBBLE / 2);

  useEffect(() => {
    const el = ref.current;
    if (!el || count === 0) return;

    const sync = () => {
      const w = el.clientWidth;
      const slot = (w - SIDE * 2) / count;
      const raw = SIDE + slot * (active + 0.5);
      const target = Math.min(Math.max(raw, RADIUS + HALF), w - RADIUS - HALF);

      width.set(w);

      if (first.current) {
        centre.jump(target);
        first.current = false;
      } else {
        centre.set(target);
      }
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(el);

    return () => observer.disconnect();
  }, [active, count, centre, width]);

  // Show the bar once the hero has scrolled out of the strip where the bar sits
  // (the bottom ~14% of the screen). Pages without a hero always show it.
  useEffect(() => {
    const hero = document.getElementById("home");

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!hero || !entry.isIntersecting),
      { rootMargin: "-86% 0px 0px 0px" }
    );
    observer.observe(hero ?? document.body);

    return () => observer.disconnect();
  }, [pathname]);

  if (count === 0) return null;

  const ActiveIcon = ICONS[list[active].icon];

  return (
    <motion.nav
      aria-label="Social links"
      inert={!visible}
      initial={false}
      animate={visible ? { y: 0, opacity: 1 } : { y: 120, opacity: 0 }}
      transition={{ duration: 0.5, ease }}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div
        ref={ref}
        className="pointer-events-auto relative mx-4 mb-3 w-full max-w-[460px]"
        style={{ height: BAR_H }}
      >
        {/* bar with the moving cut-out */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_14px_22px_rgba(0,0,0,0.22)]"
        >
          <motion.path
            d={path}
            fill="var(--card)"
            fillOpacity="0.94"
            stroke="var(--border)"
            strokeWidth="1"
          />
        </svg>

        {/* floating active bubble */}
        <motion.span
          aria-hidden
          style={{
            x: bubbleX,
            top: DEPTH - 4 - BUBBLE,
            width: BUBBLE,
            height: BUBBLE,
          }}
          className="pointer-events-none absolute left-0 z-10 grid place-items-center rounded-full bg-primary text-on-primary shadow-[0_10px_26px_-4px_var(--primary)]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={active}
              initial={{ scale: 0.3, rotate: -90, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.3, rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2, ease }}
              className="grid place-items-center"
            >
              <ActiveIcon size={20} />
            </motion.span>
          </AnimatePresence>
        </motion.span>

        {/* buttons */}
        <ul
          className="relative z-20 grid h-full"
          style={{
            gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
            padding: `0 ${SIDE}px`,
          }}
        >
          {list.map((item, index) => {
            const on = index === active;
            const Icon = ICONS[item.icon];
            const external = isExternal(item.href);

            return (
              <li key={item.name} className="h-full">
                <motion.a
                  href={item.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={item.name}
                  aria-current={on ? "true" : undefined}
                  // mouse hover = same animation as a tap; touch still uses tap
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setActive(index);
                  }}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  whileTap={{ scale: 0.9 }}
                  className="relative flex h-full w-full items-center justify-center outline-none"
                >
                  <motion.span
                    animate={{
                      opacity: on ? 0 : 1,
                      scale: on ? 0.4 : 1,
                      y: on ? -10 : 4,
                    }}
                    transition={{ duration: 0.35, ease }}
                    className="text-paragraph"
                  >
                    <Icon size={19} />
                  </motion.span>

                  <motion.span
                    animate={{ opacity: on ? 1 : 0, y: on ? 0 : 8 }}
                    transition={{ duration: 0.35, ease }}
                    className="absolute bottom-2.5 text-[11px] font-bold tracking-wide text-primary"
                  >
                    {item.name}
                  </motion.span>
                </motion.a>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.nav>
  );
}