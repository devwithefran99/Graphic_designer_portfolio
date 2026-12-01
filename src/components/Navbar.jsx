"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import {
  FiArrowUpRight,
  FiDownload,
  FiMenu,
  FiMoon,
  FiSun,
  FiX,
} from "react-icons/fi";
import { FaBehance, FaDribbble, FaLinkedinIn } from "react-icons/fa6";

/* ------------------------------------------------------------------ */
/*  Site config — edit these values, the UI updates automatically     */
/* ------------------------------------------------------------------ */
const SITE = {
  name: "Ekram",
  role: "Graphic & UX/UI Designer",
  resume: "/cv.pdf",
};

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Work", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#resume" },
  { name: "Contact", href: "#contact" },
];

const socials = [
  { name: "Behance", href: "https://behance.net", Icon: FaBehance },
  { name: "Dribbble", href: "https://dribbble.com", Icon: FaDribbble },
  { name: "LinkedIn", href: "https://linkedin.com", Icon: FaLinkedinIn },
];

/* ------------------------------------------------------------------ */
/*  Logo                                                              */
/* ------------------------------------------------------------------ */
function Logo({ onClick }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label={`${SITE.name} — ${SITE.role}`}
      className="group flex shrink-0 items-center gap-2.5"
    >
      <span
        className="
          relative grid h-10 w-10 place-items-center overflow-hidden rounded-[13px]
          bg-gradient-to-br from-primary to-primary-hover text-on-primary
          shadow-lg shadow-primary/25 ring-1 ring-inset ring-white/25
          transition-all duration-500 group-hover:-rotate-6 group-hover:scale-105
          sm:h-11 sm:w-11
        "
      >
        <span className="font-display text-lg font-extrabold leading-none tracking-tighter sm:text-xl">
          {SITE.name.charAt(0)}
        </span>
        <span className="pointer-events-none absolute -right-2 -top-2 h-5 w-5 rounded-full bg-white/20 blur-[2px]" />
        <span className="pointer-events-none absolute -bottom-3 -left-1 h-5 w-5 rounded-full bg-black/10 blur-[3px]" />
      </span>

      <span className="flex flex-col justify-center leading-none">
        <span className="font-display text-[15px] font-bold tracking-tight text-heading sm:text-base">
          {SITE.name}
          <span className="text-primary">.</span>
        </span>
        <span className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.16em] text-paragraph/70 sm:text-[9px]">
          {SITE.role}
        </span>
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/*  Theme toggle — icons swap with CSS, so no hydration mismatch      */
/* ------------------------------------------------------------------ */
function ThemeToggle({ className = "" }) {
  const { resolvedTheme, setTheme } = useTheme();

  // resolvedTheme is undefined on the server and on the very first client
  // render, so this label stays in sync without a hydration mismatch.
  const label =
    resolvedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label={label}
      title={label}
      className={`
        group relative grid h-10 w-10 shrink-0 place-items-center rounded-xl
        border border-line bg-page text-heading/70
        transition-all duration-300
        hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary-hover
        hover:shadow-lg hover:shadow-primary/10
        ${className}
      `}
    >
      <FiSun
        size={17}
        className="hidden transition-transform duration-500 group-hover:rotate-90 dark:block"
      />
      <FiMoon
        size={17}
        className="block transition-transform duration-500 group-hover:-rotate-12 dark:hidden"
      />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Navbar                                                            */
/* ------------------------------------------------------------------ */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  const asideRef = useRef(null);
  const menuBtnRef = useRef(null);
  const closeBtnRef = useRef(null);

  /* ---------- Scroll state + reading progress ---------- */
  useEffect(() => {
    let frame = 0;

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max =
          document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(window.scrollY > 12);
        setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* ---------- Track which section is on screen ---------- */
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* ---------- Lock scroll + Esc + focus trap while menu is open ---------- */
  useEffect(() => {
    if (!isOpen) return;

    const menuButton = menuBtnRef.current;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;

    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    closeBtnRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !asideRef.current) return;

      const focusable = Array.from(
        asideRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      menuButton?.focus();
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* Skip link for keyboard users */}
      <a
        href="#main"
        className="
          sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200]
          focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2
          focus:text-sm focus:font-semibold focus:text-on-primary
        "
      >
        Skip to content
      </a>

      {/* ================= NAVBAR ================= */}
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <div
          className={`
            relative mx-auto flex h-16 w-full max-w-7xl items-center gap-2 rounded-2xl
            border px-3 transition-all duration-500 sm:h-[68px] sm:gap-3 sm:px-4
            ${
              scrolled
                ? "border-line bg-card/85 shadow-[0_20px_50px_-24px] shadow-primary/35 backdrop-blur-2xl"
                : "border-transparent bg-card/55 backdrop-blur-md"
            }
          `}
        >
          {/* Left — logo */}
          <div className="flex flex-1 items-center">
            <Logo />
          </div>

          {/* Center — desktop nav */}
          <nav
            aria-label="Primary"
            className="
              hidden items-center gap-0.5 rounded-2xl border border-line/80
              bg-muted/70 p-1 lg:flex
            "
          >
            {navLinks.map((link) => {
              const id = link.href.slice(1);
              const isActive = active === id;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActive(id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`
                    relative rounded-xl px-3 py-2 text-[11px] font-bold
                    uppercase tracking-[0.08em] transition-colors duration-300
                    xl:px-4 xl:text-[11.5px]
                    ${
                      isActive
                        ? "text-on-primary"
                        : "text-paragraph hover:text-heading"
                    }
                  `}
                >
                  {isActive && (
                    <span className="absolute inset-0 rounded-xl bg-primary shadow-[0_8px_20px_-8px] shadow-primary/70" />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Right — status, theme, CTA, menu */}
          <div className="flex flex-1 items-center justify-end gap-2">
            <div
              className="
                mr-1 hidden items-center gap-2 rounded-full border border-line/70
                bg-muted/60 py-1.5 pl-2.5 pr-3 xl:flex
              "
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-paragraph">
                Open for work
              </span>
            </div>

            <ThemeToggle />

            <a
              href="#contact"
              className="
                group hidden items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5
                text-[11px] font-bold uppercase tracking-[0.1em] text-on-primary
                shadow-lg shadow-primary/25 transition-all duration-300
                hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-xl
                hover:shadow-primary/35 sm:flex
              "
            >
              Let&apos;s Talk
              <FiArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="
                grid h-10 w-10 shrink-0 place-items-center rounded-xl border
                border-line bg-page text-heading/80 transition-all duration-300
                hover:border-primary/40 hover:text-primary-hover lg:hidden
              "
            >
              <FiMenu size={20} />
            </button>
          </div>

          {/* Reading progress */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] overflow-hidden rounded-full"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-primary-hover transition-[width] duration-150 ease-out"
              style={{ width: `${progress}%`, opacity: progress > 0.5 ? 1 : 0 }}
            />
          </div>
        </div>
      </header>

      {/* ================= MOBILE DRAWER ================= */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[100] lg:hidden ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        inert={!isOpen}
      >
        {/* Overlay */}
        <div
          onClick={closeMenu}
          aria-hidden="true"
          className={`
            absolute inset-0 bg-[#04131a]/60 backdrop-blur-sm transition-opacity
            duration-300 ${isOpen ? "opacity-100" : "opacity-0"}
          `}
        />

        {/* Panel */}
        <aside
          ref={asideRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`
            absolute right-0 top-0 flex h-full w-[88%] max-w-[380px] flex-col
            overflow-hidden border-l border-line bg-card
            shadow-[-24px_0_70px_-30px_rgba(0,0,0,0.55)]
            transition-transform duration-500
            ease-[cubic-bezier(0.22,1,0.36,1)]
            ${isOpen ? "translate-x-0" : "translate-x-full"}
          `}
        >
          {/* Panel header */}
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-line px-5">
            <Logo onClick={closeMenu} />

            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="
                grid h-10 w-10 place-items-center rounded-xl text-paragraph/80
                transition-colors duration-300 hover:bg-red-500/10
                hover:text-red-500
              "
            >
              <FiX size={20} />
            </button>
          </div>

          {/* Status */}
          <div className="shrink-0 px-5 pt-5">
            <div className="flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/[0.06] px-3 py-2.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-primary">
                Available for freelance
              </span>
            </div>
          </div>

          {/* Links */}
          <nav
            aria-label="Mobile primary"
            className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-5 py-5"
          >
            {navLinks.map((link, index) => {
              const id = link.href.slice(1);
              const isActive = active === id;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setActive(id);
                    closeMenu();
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`
                    group flex items-center justify-between rounded-xl border
                    px-4 py-3 transition-all duration-300
                    ${
                      isActive
                        ? "border-primary/25 bg-primary/[0.08]"
                        : "border-transparent hover:border-primary/15 hover:bg-primary/[0.05]"
                    }
                  `}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? "bg-primary shadow-[0_0_8px_var(--primary)]"
                          : "bg-line group-hover:bg-primary/60"
                      }`}
                    />
                    <span
                      className={`font-display text-[19px] font-semibold tracking-tight transition-colors duration-300 ${
                        isActive
                          ? "text-primary"
                          : "text-heading group-hover:text-primary-hover"
                      }`}
                    >
                      {link.name}
                    </span>
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="text-[9px] font-semibold tracking-[0.1em] text-paragraph/40">
                      0{index + 1}
                    </span>
                    <FiArrowUpRight
                      size={14}
                      className={`transition-all duration-300 ${
                        isActive
                          ? "text-primary"
                          : "text-paragraph/30 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                      }`}
                    />
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Panel footer */}
          <div className="shrink-0 border-t border-line px-5 pb-6 pt-5">
            <div className="mb-4 flex items-center gap-2">
              {socials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="
                    grid h-9 w-9 place-items-center rounded-xl border border-line
                    bg-page text-paragraph transition-all duration-300
                    hover:-translate-y-0.5 hover:border-primary/40
                    hover:text-primary-hover
                  "
                >
                  <Icon size={15} />
                </a>
              ))}
              <span className="ml-auto text-[9px] font-semibold uppercase tracking-[0.14em] text-paragraph/50">
                Dhaka · GMT+6
              </span>
            </div>

            <a
              href="#contact"
              onClick={closeMenu}
              className="
                group flex w-full items-center justify-center gap-2 rounded-xl
                bg-primary px-4 py-3 text-[12px] font-bold uppercase
                tracking-[0.1em] text-on-primary shadow-lg shadow-primary/25
                transition-all duration-300 hover:bg-primary-hover
                hover:shadow-xl hover:shadow-primary/30
              "
            >
              Start a project
              <FiArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <a
              href={SITE.resume}
              download
              onClick={closeMenu}
              className="
                mt-2 flex w-full items-center justify-center gap-2 rounded-xl
                border border-line bg-page px-4 py-3 text-[12px] font-bold
                uppercase tracking-[0.1em] text-heading transition-all
                duration-300 hover:border-primary/40 hover:text-primary-hover
              "
            >
              Download CV
              <FiDownload size={15} />
            </a>
          </div>

          {/* Decorative glow */}
          <div className="pointer-events-none absolute -right-24 -top-16 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-secondary/20 blur-3xl dark:bg-secondary/40" />
        </aside>
      </div>
    </>
  );
}
