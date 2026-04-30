import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageTransition } from "@/components/PageTransition";
import { FloatingContactButton } from "@/components/FloatingContactButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins"
});

export const metadata: Metadata = {
  title: "Nexvora Labs — Building Intelligent Digital Experiences",
  description:
    "Nexvora Labs is a global digital agency building premium web platforms and AI automation systems for international businesses."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen antialiased">
        <SmoothScroll>
          <div className="pointer-events-none fixed inset-0 grid-fade opacity-70" />
          <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(96,165,250,0.18),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(139,92,246,0.14),transparent_45%)]" />
          <SiteHeader />
          <PageTransition>{children}</PageTransition>
          <SiteFooter />
          <FloatingContactButton />
        </SmoothScroll>
      </body>
    </html>
  );
}

