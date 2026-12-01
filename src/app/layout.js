import { Manrope, Sora } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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

export const metadata = {
  title: "Ekram — Graphic & UX/UI Designer",
  description:
    "Portfolio of Ekram, a graphic and UX/UI designer crafting brands, interfaces and digital experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-page text-foreground">
        <Providers>
          <Navbar />
          <main id="main" className="flex-1 pt-[84px] sm:pt-[92px]">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
