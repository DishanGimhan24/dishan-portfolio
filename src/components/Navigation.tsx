"use client";
import { useEffect, useState } from "react";
import { NAV, PROFILE } from "@/lib/data";
import { lockScroll, scrollToTarget } from "@/lib/scroll";
export default function Navigation() {
  const [scrolled, setScrolled] = useState(false), [active, setActive] = useState(""), [open, setOpen] = useState(false), [prog, setProg] = useState(0);
  useEffect(() => { const f = () => { setScrolled(scrollY > 40); setProg(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)); }; f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" }); NAV.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); }); return () => io.disconnect(); }, []);
  useEffect(() => { lockScroll(open); const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false); addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, [open]);
  const go = (id: string) => { setOpen(false); setTimeout(() => scrollToTarget(id), open ? 50 : 0); };
  return (<>
    <div aria-hidden className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-[var(--ink)]" style={{ transform: `scaleX(${prog})` }} />
    <header className="fixed left-0 top-0 z-50 flex w-full items-center justify-between px-[var(--gutter)] py-4">
      <button onClick={() => scrollToTarget("top")} aria-label="Back to top" className="group flex items-center gap-3">
        <span className={`grid h-11 w-11 place-items-center rounded-full text-sm font-bold transition-all duration-500 group-hover:rotate-[360deg] ${scrolled ? "bg-[var(--ink)] text-white" : "shadow-[inset_0_0_0_1.5px_var(--ink)]"}`}>{PROFILE.initials}</span>
        <span className={`font-semibold transition-opacity ${scrolled ? "opacity-0" : ""}`}>{PROFILE.name}</span>
      </button>
      <nav aria-label="Primary" className={`hidden gap-1 rounded-full p-1 md:flex ${scrolled ? "bg-white/70 shadow-[inset_0_0_0_1px_var(--line)] backdrop-blur-[12px]" : ""}`}>
        {NAV.map(([id, label]) => <button key={id} onClick={() => go(id)} aria-current={active === id ? "true" : undefined} className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${active === id ? "bg-[var(--ink)] text-white" : "hover:bg-black/5"}`}>{label}</button>)}
      </nav>
      <button className="btn btn-s bg-white/70 py-2 backdrop-blur md:hidden" onClick={() => setOpen(true)} aria-expanded={open}>Menu</button>
    </header>
    <div role="dialog" aria-label="Menu" aria-hidden={!open} className="fixed inset-0 z-[70] bg-[var(--paper)] px-[var(--gutter)] py-6 transition-[clip-path] duration-700 [transition-timing-function:var(--ease)]" style={{ clipPath: open ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" }}>
      <div className="flex justify-end"><button className="btn btn-s" onClick={() => setOpen(false)}>Close</button></div>
      <ul className="mt-10 grid gap-2">{NAV.map(([id, label], i) => <li key={id} style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }} className={`transition-all duration-700 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}><button tabIndex={open ? 0 : -1} onClick={() => go(id)} className="flex items-baseline gap-4 text-5xl font-bold tracking-[-.04em]"><span className="font-[var(--font-mono)] text-sm text-[var(--mute)]">0{i + 1}</span>{label}</button></li>)}</ul>
    </div>
  </>);
}
