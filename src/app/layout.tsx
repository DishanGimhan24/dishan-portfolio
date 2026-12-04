import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
const body = localFont({ src: "../fonts/InterTight.woff2", variable: "--font-body", weight: "100 900", display: "swap" });
const serif = localFont({ src: [{ path: "../fonts/InstrumentSerif.woff2", style: "normal" }, { path: "../fonts/InstrumentSerif-Italic.woff2", style: "italic" }], variable: "--font-serif", display: "swap" });
const mono = localFont({ src: "../fonts/JetBrainsMono.woff2", variable: "--font-mono", weight: "100 800", display: "swap" });
export const metadata: Metadata = { title: "Dishan Gimhan — Full Stack Web Developer", description: "Software Engineer and BSc (Hons) IT graduate building fullstack web apps, POS systems and e-commerce platforms.", openGraph: { images: ["/og.jpg"] }, icons: { icon: "/favicon.ico" } };
export const viewport: Viewport = { themeColor: "#f4f2ee" };
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${body.variable} ${serif.variable} ${mono.variable}`}><body>{children}</body></html>;
}
