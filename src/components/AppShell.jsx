"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function AppShell({ children, settings }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <div className="min-h-dvh">{children}</div>;
  }

  return (
    <>
      <Navbar location={settings?.location} />
      <main id="main" className="flex-1 pt-[84px] sm:pt-[92px]">
        {children}
      </main>
      <Footer
        contactEmail={settings?.contactEmail}
        location={settings?.location}
      />
    </>
  );
}
