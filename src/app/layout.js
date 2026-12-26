import { Manrope, Sora } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import AppShell from "@/components/AppShell";
import Preloader from "@/components/Preloader";
import { getSettings } from "@/lib/settings";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata() {
  const settings = await getSettings();

  return {
    title: settings.seoTitle,
    description: settings.seoDescription,
  };
}

export default async function RootLayout({ children }) {
  const settings = await getSettings();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${manrope.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-page text-foreground">
        {/*
          The saved theme is applied by `src/instrumentation-client.js`, which
          Next.js runs before React hydrates. Rendering no <script> here keeps
          React from warning about script tags (including on error pages).
        */}
        <Preloader />
        <Providers>
          <AppShell settings={settings}>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
