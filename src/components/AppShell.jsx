"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MobileBottomNav from "./MobileBottomNav";

export default function AppShell({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <div className="min-h-dvh">{children}</div>;
  }

  return (
    <>
      <Navbar />
      <main id="main" className="flex-1 pt-[84px] sm:pt-[92px]">
        {children}
      </main>
      <Footer />

      {/* spacer so the fixed bottom nav never hides the footer */}
      <div className="h-24" aria-hidden />
      <MobileBottomNav />
    </>
  );
}