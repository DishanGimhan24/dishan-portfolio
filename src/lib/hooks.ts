"use client";
import { useEffect, useRef, useState } from "react";
export const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export function useInView<T extends HTMLElement>(threshold = 0.3) {
  const ref = useRef<T>(null); const [seen, setSeen] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold }); io.observe(el); return () => io.disconnect(); }, [threshold]);
  return [ref, seen] as const;
}
// 0→1 progress of an element passing through the viewport
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null); const [p, setP] = useState(0);
  useEffect(() => { let raf = 0; const f = () => { const el = ref.current; if (el) { const r = el.getBoundingClientRect(); const vh = innerHeight; setP(Math.min(1, Math.max(0, (vh * 0.6 - r.top) / (r.height))))} };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(f); }; f(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); }; }, []);
  return [ref, p] as const;
}
