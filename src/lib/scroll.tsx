"use client";
import Lenis from "lenis";
import { reduced } from "./hooks";
let lenis: Lenis | null = null;
export function initScroll() { if (reduced()) return () => {}; lenis = new Lenis({ duration: 1.1 }); let raf = 0; const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); return () => { cancelAnimationFrame(raf); lenis?.destroy(); lenis = null; }; }
export function scrollToTarget(id: string) { const el = id === "top" ? 0 : document.getElementById(id); if (el === null) return; if (lenis) lenis.scrollTo(el as HTMLElement | number, { offset: id === "top" ? 0 : -20 }); else (el === 0 ? window.scrollTo({ top: 0 }) : (el as HTMLElement).scrollIntoView()); }
export function lockScroll(on: boolean) { if (on) lenis?.stop(); else lenis?.start(); document.documentElement.style.overflow = on ? "hidden" : ""; }
