"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiGrid,
  FiFileText,
  FiFolder,
  FiUsers,
  FiBriefcase,
  FiInbox,
  FiSettings,
  FiExternalLink,
} from "react-icons/fi";

const links = [
  { href: "/admin", label: "Overview", Icon: FiGrid },
  { href: "/admin/projects", label: "Projects", Icon: FiFolder },
  { href: "/admin/clients", label: "Clients", Icon: FiUsers },
  { href: "/admin/services", label: "Services", Icon: FiBriefcase },
  { href: "/admin/resume", label: "Resume", Icon: FiFileText },
  { href: "/admin/messages", label: "Messages", Icon: FiInbox },
  { href: "/admin/settings", label: "Settings", Icon: FiSettings },
];

export default function AdminNav() {
  const pathname = usePathname();
  const navRef = useRef(null);

  // On phones the links scroll sideways: keep the current page in view.
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector('[aria-current="page"]');

    if (nav && link) {
      nav.scrollLeft =
        link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
    }
  }, [pathname]);

  return (
    <nav
      ref={navRef}
      aria-label="Dashboard"
      className="relative flex gap-1 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:px-8 lg:flex-col lg:p-0"
    >
      {links.map(({ href, label, Icon }) => {
        const active =
          href === "/admin" ? pathname === href : pathname?.startsWith(href);

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
              active
                ? "bg-primary text-on-primary shadow-md shadow-primary/20"
                : "text-paragraph hover:bg-muted hover:text-heading"
            }`}
          >
            <Icon size={17} />
            {label}
          </Link>
        );
      })}

      <Link
        href="/"
        className="flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-paragraph transition-colors hover:bg-muted hover:text-heading lg:mt-4"
      >
        <FiExternalLink size={17} />
        View site
      </Link>
    </nav>
  );
}
