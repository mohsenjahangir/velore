import type { Metadata } from "next";
import "./globals.css";
import "./motion.css";
import "./journal.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { SITE_NAME, SITE_URL } from "@/lib/site";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "VELORE — Fewer, Better Things", template: "%s — VELORE" },
  description: "A considered wardrobe of modern essentials, with stories on style, culture and materials.",
  openGraph: { type: "website", siteName: SITE_NAME, title: "VELORE — Fewer, Better Things", description: "A considered wardrobe of modern essentials." },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a><Providers><Header/><div id="main-content" tabIndex={-1}>{children}</div><Footer/></Providers></body></html>}
