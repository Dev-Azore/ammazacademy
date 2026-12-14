import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFAB } from "@/components/layout/WhatsAppFAB";
import { PageTransition } from "@/components/layout/PageTransition";
import ScrollProgress from "@/components/layout/ScrollProgress";
import { MotionConfig } from "framer-motion";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

export const metadata: Metadata = {
  title: {
    default: "Ammaz Academy | Speak Well, Think Creatively, Shine",
    template: "%s | Ammaz Academy",
  },
  description:
    "English Language and Creativity classes for kids and adults. Physical and Virtual sessions available.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <MotionConfig reducedMotion="user">
          <a
            className="sr-only z-[60] rounded bg-white p-3 text-brand-charcoal focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
            href="#main-content"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-grow">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <WhatsAppFAB />
          <ScrollProgress />
        </MotionConfig>
      </body>
    </html>
  );
}