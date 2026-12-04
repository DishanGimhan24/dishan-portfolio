"use client";
import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";
import { scrollToTarget } from "@/lib/scroll";
export default function Hero() {
  const sec = useRef<HTMLElement>(null), vid = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false), [blocked, setBlocked] = useState(false);
  const visible = useRef(true), want = useRef(true);
  useEffect(() => {
    const v = vid.current!; v.muted = false;
    v.play().then(() => { setOn(true); }).catch(() => { v.muted = true; v.play().catch(() => {}); setBlocked(true); want.current = false; });
    const unlock = () => { if (!visible.current) return; v.muted = false; v.play().then(() => { setOn(true); setBlocked(false); want.current = true; }).catch(() => {}); off(); };
    const ev = ["pointerdown", "keydown", "touchend"] as const; const off = () => ev.forEach(e => removeEventListener(e, unlock)); ev.forEach(e => addEventListener(e, unlock, { once: true }));
    const io = new IntersectionObserver(([e]) => { visible.current = e.intersectionRatio >= .35; if (visible.current) { if (want.current) v.play().catch(() => {}); } else v.pause(); }, { threshold: [0, .35, 1] });
    io.observe(sec.current!); return () => { io.disconnect(); off(); };
  }, []);
  const toggle = () => { const v = vid.current!; if (on) { v.muted = true; setOn(false); want.current = true; } else { v.muted = false; v.play().then(() => { setOn(true); setBlocked(false); }); } };
  return (
    <section ref={sec} id="top" aria-label="Intro" className="relative flex min-h-svh flex-col items-center justify-end overflow-hidden pt-24">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[18%] -translate-x-1/2 select-none whitespace-nowrap font-bold uppercase leading-none tracking-[-.05em]" style={{ fontSize: "clamp(90px,24vw,360px)", color: "transparent", WebkitTextStroke: "1.5px rgba(13,13,13,.14)" }}>{PROFILE.first}</div>
      <div className="wrap relative z-10 mb-[-2vh] w-full text-center">
        <h1 className="font-bold leading-none tracking-[-.045em]" style={{ fontSize: "clamp(36px,6.5vw,88px)" }}>{PROFILE.role.replace(/ Web Developer$/, "")} <em className="serif">Web Developer.</em></h1>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button className="btn btn-p" onClick={() => scrollToTarget("work")}>Explore work</button>
          <button className="btn btn-s" onClick={() => scrollToTarget("contact")}>Let’s talk</button>
          <a className="btn btn-s" href={PROFILE.resume} download>Résumé ↓</a>
        </div>
      </div>
      <div className="relative mt-4" style={{ height: "min(70svh,1040px)", aspectRatio: "768/960" }}>
        <video ref={vid} muted loop playsInline preload="auto" aria-label={`${PROFILE.name} introducing himself`} className="h-full w-full" style={{ mixBlendMode: "multiply" }}>
          <source src="/hero/hero.webm" type="video/webm" /><source src="/hero/hero.mp4" type="video/mp4" />
        </video>
        <button onClick={toggle} aria-label={on ? "Mute intro" : "Play intro with sound"} className="absolute bottom-6 right-0 grid h-[46px] w-[46px] place-items-center rounded-full bg-[var(--ink)] text-white">
          {blocked && <span aria-hidden className="absolute inset-0 animate-ping rounded-full ring-2 ring-[var(--ink)]/40" />}
          {on ? <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden><rect x="2" y="1" width="3.5" height="12"/><rect x="8.5" y="1" width="3.5" height="12"/></svg> : <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden><path d="M3 1l10 6-10 6z"/></svg>}
        </button>
      </div>
    </section>
  );
}
