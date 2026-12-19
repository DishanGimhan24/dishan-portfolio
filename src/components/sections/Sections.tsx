"use client";
import { useEffect, useRef, useState } from "react";
import { EXPERIENCE, FAMILIES, HIGHLIGHTS, PROFILE, PROJECTS, SKILLS, type Skill } from "@/lib/data";
import { reduced, useInView, useScrollProgress } from "@/lib/hooks";
import TechLogo, { isBrand } from "../ui/TechLogo";

const Head = ({ n, label, children, em }: { n: string; label: string; children: string; em: string }) => (
  <div className="mb-14"><p className="tag rv">{n} — {label}</p><h2 className="h2 rv" style={{ ["--i" as string]: 1 }}>{children} <em>{em}</em></h2></div>
);

/* ---------- About: lanyard ID card ---------- */
function IdCard() {
  const [flip, setFlip] = useState(false); const swing = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced()) return; let ang = 0, vel = 0, lastX = 0, push = 0, raf = 0, t = 0;
    const mv = (e: PointerEvent) => { push += (e.clientX - lastX) * 0.02; lastX = e.clientX; };
    addEventListener("pointermove", mv, { passive: true });
    const loop = () => { t += .016; const sway = Math.sin(t * .9) * 1.6; vel += (-ang * .06) + push; push = 0; vel *= .94; ang += vel; ang = Math.max(-18, Math.min(18, ang)); if (swing.current) swing.current.style.transform = `rotate(${ang + sway}deg)`; raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop); return () => { removeEventListener("pointermove", mv); cancelAnimationFrame(raf); };
  }, []);
  const rows: [string, string][] = [["ID No.", "DG-2026-0042"], ["Dept.", "Information Technology"], ["Univ.", "SLIIT"], ["Valid till", PROFILE.validTill]];
  return (
    <div className="mx-auto w-[320px] max-w-full" style={{ perspective: 1200 }}>
      <div ref={swing} style={{ transformOrigin: "50% -40px" }} className="flex flex-col items-center">
        <div className="relative h-14 w-[30px] overflow-hidden rounded-sm bg-[var(--ink)]" aria-hidden><div className="absolute inset-0 flex items-center justify-center"><span className="-rotate-90 whitespace-nowrap font-[var(--font-mono)] text-[8px] tracking-widest text-white/80">{PROFILE.name.toUpperCase()}</span></div></div>
        <div aria-hidden className="-mt-0.5 h-5 w-6 rounded-b-md bg-gradient-to-b from-[#cfcfcf] to-[#8c8c8c]" />
        <button onClick={() => setFlip(f => !f)} aria-pressed={flip} aria-label="Flip ID card" className="group relative h-[404px] w-[300px] text-left [transform-style:preserve-3d] transition-transform duration-[900ms] [transition-timing-function:var(--ease)] hover:[transform:rotateY(180deg)] focus-visible:[transform:rotateY(180deg)]" style={flip ? { transform: "rotateY(180deg)" } : undefined}>
          <div className="card absolute inset-0 overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,.25)] [backface-visibility:hidden]">
            <div className="bg-[var(--ink)] py-3 text-center font-[var(--font-mono)] text-[11px] tracking-[.3em] text-white">DEVELOPER ID</div>
            <div className="mx-auto mt-5 h-[156px] w-[128px] rounded-[22px] bg-gradient-to-b from-[#ddd] to-[#9a9a9a] p-[3px] shadow-[0_0_40px_rgba(0,0,0,.12)]"><div className="h-full w-full overflow-hidden rounded-[20px] bg-white">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/portrait-bust.webp" alt={`Portrait of ${PROFILE.name}`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" /></div></div>
            <div className="mt-4 px-6 text-center"><div className="text-xl font-bold tracking-tight">{PROFILE.name}</div><div className="text-xs text-[var(--mute)]">{PROFILE.role}</div></div>
            <dl className="mt-3 grid gap-1 px-6 font-[var(--font-mono)] text-[10px]">{rows.map(([k, v]) => <div key={k} className="flex justify-between border-b border-[var(--line)] pb-1"><dt className="text-[var(--mute)]">{k}</dt><dd>{v}</dd></div>)}</dl>
            <div aria-hidden className="absolute bottom-3 left-6 right-6 flex items-end justify-between"><div className="flex h-7 items-end gap-[2px]">{Array.from({ length: 34 }, (_, i) => <i key={i} className="block bg-[var(--ink)]" style={{ width: i % 3 ? 1.5 : 3, height: 14 + ((i * 7) % 14) }} />)}</div><div className="h-8 w-8 rounded-full bg-[conic-gradient(#ddd,#999,#eee,#aaa,#ddd)]" /></div>
          </div>
          <div className="card absolute inset-0 flex flex-col justify-between p-7 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div><p className="tag">What I am</p><ul className="grid gap-2 text-sm text-[var(--ink-2)]"><li>{PROFILE.role}</li><li>BSc (Hons) IT, SLIIT, class of 2026</li><li>Cut page load time by 40%</li><li>Projects: {PROJECTS.map(p => p.title).join(" · ")}</li><li>{PROFILE.languages}</li></ul></div>
            <p className="font-[var(--font-serif)] text-2xl italic">{PROFILE.name}<span className="mt-1 block font-[var(--font-mono)] text-[10px] not-italic text-[var(--mute)]">If found, say hello · {PROFILE.email}</span></p>
          </div>
        </button>
      </div>
    </div>
  );
}
export function About() {
  const facts: [string, string][] = [["Location", PROFILE.location], ["Education", `${PROFILE.degree}, SLIIT`], ["Now", "Software Engineer, The Web Sushi"], ["Email", PROFILE.email]];
  return (
    <section id="about" className="sec"><div className="wrap">
      <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,1fr)_320px_minmax(0,1fr)]">
        <div className="rv"><p className="tag">01 — About</p><h2 className="h2 mb-8 !text-[clamp(36px,5vw,72px)]">Hi, I’m <em>{PROFILE.first}.</em></h2>
          <p className="text-lg leading-relaxed text-[var(--ink-2)]">{PROFILE.summary}</p><p className="mt-4 text-lg text-[var(--ink-2)]">{PROFILE.extra}</p>
          <div className="mt-8 flex flex-wrap gap-3"><a className="btn btn-p" href={PROFILE.resume} download>Résumé</a><a className="btn btn-s" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a><a className="btn btn-s" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div></div>
        <div className="rv"><IdCard /></div>
        <div className="rv self-stretch"><p className="tag">Quick facts</p><dl>{facts.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-2 border-b border-[var(--line)] py-4"><dt className="text-[var(--mute)]">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl>
          <p className="serif mt-8 text-3xl leading-tight">Faster pages, real-time features, and APIs that hold up in production.</p></div>
      </div>
    </div></section>
  );
}

/* ---------- Skills: periodic table ---------- */
export function Skills() {
  const [fam, setFam] = useState<string>("All"), [sel, setSel] = useState<Skill>(SKILLS[4]);
  const usedBy = (s: Skill) => PROJECTS.filter(p => p.tech.some(t => t.toLowerCase().replace(/[^a-z]/g, "") === s.name.toLowerCase().replace(/[^a-z]/g, ""))).map(p => p.title);
  const [ref, seen] = useInView<HTMLDivElement>(.1);
  return (
    <section id="skills" className="sec"><div className="wrap">
      <Head n="02" label="Skills" em="my stack.">The periodic table of</Head>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by family">{["All", ...FAMILIES].map(f => <button key={f} onClick={() => setFam(f)} aria-pressed={fam === f} className={`rounded-full px-4 py-2 text-sm font-medium shadow-[inset_0_0_0_1px_var(--line)] transition-colors ${fam === f ? "bg-[var(--ink)] text-white" : "hover:bg-white"}`}>{f}</button>)}</div>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div ref={ref} className="grid grid-cols-4 gap-2 sm:gap-3 lg:grid-cols-8">
          {SKILLS.map((s, i) => { const on = fam === "All" || s.family === fam; return (
            <button key={s.name} onMouseEnter={() => setSel(s)} onFocus={() => setSel(s)} onClick={() => setSel(s)} aria-label={`${s.name}, ${s.family}`}
              className={`card relative aspect-square p-2 text-left transition-all duration-500 hover:-translate-y-1 hover:shadow-lg sm:p-3 ${on ? "" : "opacity-25"} ${sel === s ? "!bg-[var(--ink)] text-white" : ""}`}
              style={{ opacity: seen ? undefined : 0, transform: seen ? undefined : "translateY(16px)", transitionDelay: `${((Math.floor(i / 8)) + (i % 8)) * 40}ms` }}>
              <span className="font-[var(--font-mono)] text-[9px] opacity-60">{i + 1}</span>
              <span className="absolute inset-x-0 top-[38%] text-center text-xl font-bold tracking-tight sm:text-2xl">{s.sym}</span>
              <span className="absolute inset-x-1 bottom-1.5 truncate text-center text-[9px] sm:text-[10px]">{s.name}</span>
            </button>); })}
        </div>
        <aside aria-live="polite" className="card sticky top-24 p-8 text-center"><p className="tag">Inspector</p>
          <div key={sel.name} className="mx-auto grid h-[150px] w-[150px] place-items-center [animation:pop_.6s_var(--ease)]">{isBrand(sel.logo) ? <TechLogo logo={sel.logo} name={sel.name} size={150} /> : <span className="text-7xl font-bold tracking-tighter">{sel.sym}</span>}</div>
          <h3 className="mt-4 text-2xl font-bold tracking-tight">{sel.name}</h3><p className="text-sm text-[var(--mute)]">{sel.family}</p>
          <p className="mt-3 text-sm text-[var(--ink-2)]">{usedBy(sel).length ? `Used in: ${usedBy(sel).join(", ")}` : "Used in my day-to-day work."}</p></aside>
      </div>
      <style>{`@keyframes pop{0%{transform:scale(.6);opacity:0}60%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}`}</style>
    </div></section>
  );
}

/* ---------- Work: accordion ---------- */
const CICD_VIEWS = [
  { key: "runs", label: "Failed runs", badge: "Live KPI & PR sync", src: "/projects/cicd-dashboard.png", bg: "bg-[#0b1020]", fit: "object-contain p-1", alt: "CI/CD AI Log Analyzer dashboard showing failed runs, merged PR rate, token usage, and estimated cost" },
  { key: "diff", label: "Diff & Merge", badge: "Side-by-side auto-fix", src: "/projects/cicd-diff-drawer.png", bg: "bg-[#0b1020]", fit: "object-contain p-1", alt: "CI/CD Diff Drawer showing Gemini root cause analysis, side-by-side Python fix, and Merge/Close/Re-analyze controls" },
  { key: "mail", label: "Email alert", badge: "Instant SMTP report", src: "/projects/cicd-email-alert.png", bg: "bg-white", fit: "object-cover object-top", alt: "Automated HTML failure alert email showing root cause, suggested fix, unified code patch, and one-click Review & Merge PR button" },
] as const;

function Mini({ id, onZoom }: { id: string; onZoom?: (src: string, alt: string, light?: boolean) => void }) {
  const [tab, setTab] = useState(0);
  const view = CICD_VIEWS[tab];
  return (
    <div aria-label={id === "gaming" ? "Illustrative UI" : "Product UI preview"} className="card mx-auto flex w-full max-w-[350px] flex-col overflow-hidden bg-[#fafafa] p-3.5 text-[10px]">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <div className="flex gap-1"><i className="h-2 w-2 rounded-full bg-[var(--faint)]" /><i className="h-2 w-2 rounded-full bg-[var(--soft)]" /><i className="h-2 w-2 rounded-full bg-[var(--soft)]" /></div>
        {id === "cicd" && (
          <div className="flex gap-0.5 rounded-full bg-[var(--soft)] p-0.5" role="tablist" aria-label="Dashboard views">
            {CICD_VIEWS.map((v, idx) => (
              <button key={v.key} type="button" role="tab" aria-selected={tab === idx} onClick={e => { e.stopPropagation(); setTab(idx); }}
                className={`rounded-full px-2 py-0.5 text-[8.5px] font-semibold transition-colors ${tab === idx ? "bg-[var(--ink)] text-white" : "text-[var(--mute)] hover:text-[var(--ink)]"}`}>
                {v.label}
              </button>
            ))}
          </div>
        )}
      </div>
      {id === "cicd" ? (
        <div className="grid gap-2">
          <button type="button" onClick={e => { e.stopPropagation(); onZoom?.(view.src, view.alt, view.key === "mail"); }} aria-label={`Expand ${view.label} screenshot`}
            className={`group relative h-[148px] w-full overflow-hidden rounded-xl border border-[var(--line)] ${view.bg} text-left sm:h-[164px]`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={view.src} src={view.src} alt={view.alt} className={`h-full w-full ${view.fit} transition-transform duration-700 group-hover:scale-[1.03]`} />
            <span className="absolute bottom-1.5 left-1.5 rounded-full bg-white/95 px-2 py-0.5 text-[8.5px] font-semibold text-[var(--ink)] shadow-sm">{view.badge}</span>
            <span className="absolute right-1.5 top-1.5 rounded-full bg-black/65 px-2 py-0.5 text-[8px] font-medium text-white/90 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">Click to zoom</span>
          </button>
          <div className="grid h-[52px] grid-cols-3 gap-1.5 text-center">
            <div className="grid place-items-center rounded-lg bg-[var(--soft)] px-1"><b className="text-xs">Auto-PR</b><span className="text-[7.5px] text-[var(--mute)]">Guarded branches</span></div>
            <div className="grid place-items-center rounded-lg bg-[var(--soft)] px-1"><b className="text-xs">Multi-LLM</b><span className="text-[7.5px] text-[var(--mute)]">Cost routing</span></div>
            <div className="grid place-items-center rounded-lg bg-[var(--soft)] px-1"><b className="text-xs">Alerts</b><span className="text-[7.5px] text-[var(--mute)]">Email patch + UI</span></div>
          </div>
        </div>
      ) : id === "wildlife" ? (
        <div className="grid gap-2">
          <button type="button" onClick={e => { e.stopPropagation(); onZoom?.("/projects/wildlife-dashboard.png", "Wildlife safety system dashboard"); }} aria-label="Expand Wildlife dashboard screenshot"
            className="group relative h-[148px] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[#08343d] text-left sm:h-[164px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/wildlife-dashboard.png" alt="Wildlife safety system dashboard" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute bottom-1.5 left-1.5 rounded-full bg-white/95 px-2 py-0.5 text-[8.5px] font-semibold text-[var(--ink)]">AI risk prediction</span>
          </button>
          <div className="grid h-[52px] grid-cols-3 gap-1.5 text-center">
            <div className="grid place-items-center rounded-lg bg-[var(--soft)] px-1"><b className="text-xs">99.7%</b><span className="text-[7.5px] text-[var(--mute)]">Test accuracy</span></div>
            <div className="grid place-items-center rounded-lg bg-[var(--soft)] px-1"><b className="text-xs">7-day</b><span className="text-[7.5px] text-[var(--mute)]">Risk forecast</span></div>
            <div className="grid place-items-center rounded-lg bg-[var(--soft)] px-1"><b className="text-xs">24/7</b><span className="text-[7.5px] text-[var(--mute)]">Early warning</span></div>
          </div>
        </div>
      ) : (
        <div className="grid gap-2">
          <div className="rounded-lg bg-white p-2.5 shadow-[inset_0_0_0_1px_var(--line)]">Username</div>
          <div className="rounded-lg bg-white p-2.5 shadow-[inset_0_0_0_1px_var(--line)]">Password</div>
          <div className="rounded-full bg-[var(--ink)] p-2.5 text-center text-white">Login</div>
        </div>
      )}
      <p className="mt-2.5 text-center text-[9px] text-[var(--mute)]">{id === "gaming" ? "Illustrative UI" : "Product UI preview"}</p>
    </div>
  );
}
export function Work() {
  const [open, setOpen] = useState(0);
  const [zoom, setZoom] = useState<{ src: string; alt: string; light?: boolean } | null>(null);
  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setZoom(null); };
    addEventListener("keydown", onKey); return () => removeEventListener("keydown", onKey);
  }, [zoom]);
  return (
    <section id="work" className="sec"><div className="wrap">
      <Head n="03" label="Selected work" em="built.">Things I’ve</Head>
      <div className="flex flex-col gap-3 lg:min-h-[500px] lg:flex-row">
        {PROJECTS.map((p, i) => { const o = open === i; return (
          <article key={p.id} tabIndex={0} aria-expanded={o} onMouseEnter={() => setOpen(i)} onFocus={() => setOpen(i)} onClick={() => setOpen(i)}
            className="card relative overflow-hidden transition-[flex] duration-[900ms] [transition-timing-function:var(--ease)]" style={{ flex: o ? 8 : 1 }}>
            {!o && <div className="flex h-16 items-center gap-4 px-6 lg:h-full lg:flex-col lg:py-6"><span className="font-[var(--font-mono)] text-xs">{p.index}</span><span className="font-semibold lg:[writing-mode:vertical-rl]">{p.title}</span><span aria-hidden className="ml-auto text-2xl transition-transform hover:rotate-90 lg:ml-0 lg:mt-auto">+</span></div>}
            {o && <div className="grid min-h-full items-center gap-6 p-6 md:grid-cols-[1.45fr_minmax(240px,.85fr)] md:p-10">
              <div className="flex flex-col"><p className="tag">{p.index} — {p.kicker}</p><h3 className="text-3xl font-bold tracking-[-.04em] md:text-5xl">{p.title}</h3><p className="mt-3 text-[var(--ink-2)]">{p.description}</p>
                <ul className="mt-5 grid gap-x-6 gap-y-1.5 text-sm text-[var(--ink-2)] sm:grid-cols-2">{p.features.map(f => <li key={f}>— {f}</li>)}</ul>
                <div className="mt-5 flex flex-wrap gap-2">{p.tech.map(t => { const s = SKILLS.find(k => k.name === t); return <span key={t} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs shadow-[inset_0_0_0_1px_var(--line)]"><TechLogo logo={s?.logo} name={t} size={14} />{t}</span>; })}</div>
                {p.links.length > 0 && (
                  <div className="mt-7 flex flex-wrap gap-3">
                    {p.links.map(l => (
                      <a key={l.href} onClick={e => e.stopPropagation()} className={`project-link ${l.primary ? "" : "project-link-alt"}`} href={l.href} target="_blank" rel="noreferrer">
                        <span>{l.label}</span>
                        <span className="project-link-icon" aria-hidden><svg viewBox="0 0 16 16" width="14" height="14" fill="none"><path d="M5 11 11 5M5.5 5H11v5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                      </a>
                    ))}
                  </div>
                )}</div>
              <div className={`[animation:wipe_1s_var(--ease)] ${p.id === "gaming" ? "hidden md:block" : "block"}`}><Mini id={p.id} onZoom={(src, alt, light) => setZoom({ src, alt, light })} /></div>
            </div>}
          </article>); })}
      </div>
      {zoom && (
        <div role="dialog" aria-modal="true" aria-label="Project screenshot preview" onClick={() => setZoom(null)}
          className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-sm md:p-10">
          <div onClick={e => e.stopPropagation()} className={`relative max-h-[76svh] w-full max-w-4xl overflow-hidden rounded-3xl border p-2 shadow-2xl md:p-3 ${zoom.light ? "border-black/10 bg-white" : "border-white/15 bg-[#0b1020]"}`}>
            <button type="button" onClick={() => setZoom(null)} aria-label="Close preview"
              className={`absolute right-4 top-4 z-10 grid h-8 w-8 place-items-center rounded-full text-xs font-bold shadow ${zoom.light ? "bg-[var(--ink)] text-white" : "bg-white/90 text-[var(--ink)] hover:bg-white"}`}>✕</button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={zoom.src} alt={zoom.alt} className="max-h-[70svh] w-full rounded-2xl object-contain" />
          </div>
        </div>
      )}
      <style>{`@keyframes wipe{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}`}</style>
    </div></section>
  );
}

/* ---------- Highlights: pinned horizontal gallery ---------- */
function Count({ to, go }: { to: string; go: boolean }) {
  const [v, setV] = useState(0), num = Number(to);
  useEffect(() => { if (!go || isNaN(num)) return; if (reduced()) { setV(num); return; } let raf = 0; const t0 = performance.now(); const f = (t: number) => { const p = Math.min(1, (t - t0) / 1400); setV(Math.round(num * (1 - Math.pow(1 - p, 4)))); if (p < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf); }, [go, num]);
  return <>{isNaN(num) ? to : v}</>;
}
export function Highlights() {
  const outer = useRef<HTMLElement>(null), track = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0), [p, setP] = useState(0), [mid, setMid] = useState(0), [seen, setSeen] = useState<number[]>([]);
  useEffect(() => {
    const f = () => { const t = track.current!, o = outer.current!; const tr = Math.max(0, t.scrollWidth - innerWidth + 64); setTravel(tr); const r = o.getBoundingClientRect(); const pr = Math.min(1, Math.max(0, -r.top / Math.max(1, tr))); setP(pr);
      const cards = Array.from(t.children) as HTMLElement[]; let best = 0, bd = 1e9; cards.forEach((c, i) => { const b = c.getBoundingClientRect(); const d = Math.abs(b.left + b.width / 2 - innerWidth / 2); if (d < bd) { bd = d; best = i; } if (b.left < innerWidth * .9 && b.right > 0) setSeen(s => s.includes(i) ? s : [...s, i]); }); setMid(best); };
    f(); addEventListener("scroll", f, { passive: true }); addEventListener("resize", f); return () => { removeEventListener("scroll", f); removeEventListener("resize", f); };
  }, []);
  return (
    <section ref={outer} id="highlights" style={{ height: `calc(100svh + ${travel}px)` }} className="relative">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div className="wrap mb-10 w-full"><p className="tag">04 — Highlights</p><div className="flex items-end justify-between gap-6"><h2 className="h2 !text-[clamp(36px,5vw,72px)]">What I’ve <em>delivered.</em></h2><div aria-hidden className="mb-3 hidden h-[2px] w-48 bg-[var(--soft)] md:block"><div className="h-full origin-left bg-[var(--ink)]" style={{ transform: `scaleX(${p})` }} /></div></div></div>
        <div ref={track} className="flex gap-6 px-[var(--gutter)] will-change-transform" style={{ transform: `translate3d(${-travel * p}px,0,0)` }}>
          {HIGHLIGHTS.map((h, i) => <article key={h.label} className="card relative flex shrink-0 flex-col justify-between p-7 transition-all duration-700 [transition-timing-function:var(--ease)]" style={{ width: "clamp(340px,40vw,540px)", height: "clamp(260px,36vh,310px)", transform: mid === i ? "translateY(-12px)" : "none", boxShadow: mid === i ? "inset 0 0 0 1px var(--line),0 30px 60px -20px rgba(0,0,0,.2)" : undefined, borderRadius: 28 }}>
            <div className="flex items-center justify-between"><div className="grid h-[72px] w-[72px] place-items-center rounded-2xl bg-[var(--paper)]"><TechLogo logo={h.logo} name={h.label} size={40} /></div><span className="font-[var(--font-mono)] text-xs text-[var(--mute)]">0{i + 1} / 0{HIGHLIGHTS.length}</span></div>
            <div className="flex items-end justify-between gap-4"><div className="max-w-[55%]"><h3 className="font-semibold">{h.label}</h3><p className="mt-1 text-sm text-[var(--mute)]">{h.detail}</p></div>
              <div className="text-7xl font-bold leading-none tracking-[-.06em] sm:text-8xl" aria-label={`${h.n}${h.unit}`}><Count to={h.n} go={seen.includes(i)} />{h.unit}</div></div>
          </article>)}
          <div className="grid shrink-0 place-items-center px-10"><span className="serif text-4xl">and counting →</span></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Experience: path ---------- */
export function Experience() {
  const [ref, p] = useScrollProgress<HTMLDivElement>();
  return (
    <section id="experience" className="sec"><div className="wrap">
      <Head n="05" label="Experience & education" em="path.">The</Head>
      <div ref={ref} className="relative pl-8 md:pl-12">
        <div aria-hidden className="absolute bottom-0 left-2 top-0 w-px bg-[var(--line)] md:left-3"><div className="h-full w-full origin-top bg-[var(--ink)]" style={{ transform: `scaleY(${p})` }} /></div>
        {EXPERIENCE.map((e, i) => { const lit = p > (i + .3) / (EXPERIENCE.length + 1); return (
          <div key={e.title} className="relative pb-14">
            <span aria-hidden className={`absolute -left-[30px] top-2 h-3.5 w-3.5 rounded-full border-2 border-[var(--ink)] transition-colors duration-500 md:-left-[46px] ${lit ? "bg-[var(--ink)]" : "bg-[var(--paper)]"}`} />
            <p className="font-[var(--font-mono)] text-sm text-[var(--mute)]">{e.when}</p><h3 className="mt-1 text-3xl font-bold tracking-[-.035em]">{e.title}</h3><p className="text-[var(--ink-2)]">{e.place}</p><p className="mt-3 max-w-2xl text-[var(--mute)]">{e.detail}</p>
          </div>); })}
        <div className="rounded-3xl border border-dashed border-[var(--faint)] p-8"><p className="font-[var(--font-mono)] text-sm text-[var(--mute)]">Next</p><p className="text-3xl font-bold tracking-tight">Your <em className="serif">team?</em></p></div>
      </div>
    </div></section>
  );
}

/* ---------- Contact + footer ---------- */
export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(PROFILE.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {} };
  const hop = (t: string, o: number) => t.split("").map((c, i) => <span key={i} className="inline-block transition-transform duration-300 hover:-translate-y-3" style={{ whiteSpace: "pre" }} aria-hidden>{c}</span>).concat(o ? [] : []);
  return (
    <section id="contact" className="sec"><div className="wrap">
      <p className="tag">06 — Contact</p>
      <h2 className="h2 !text-[clamp(44px,10vw,150px)]" aria-label="Let’s build something together."><span aria-hidden>{hop("Let’s build", 0)}<br /><em className="not-italic">{hop("something together.", 0)}</em></span></h2>
      <div className="mt-12 flex flex-wrap items-center gap-4"><a href={`mailto:${PROFILE.email}`} className="text-2xl font-semibold underline underline-offset-8 md:text-4xl">{PROFILE.email}</a>
        <button onClick={copy} className="btn btn-s py-2 text-sm" aria-live="polite">{copied ? "Copied ✓" : "Copy"}</button></div>
      <div className="mt-6 flex flex-wrap gap-3"><a className="btn btn-s" href={PROFILE.phoneHref}>{PROFILE.phone}</a><a className="btn btn-s" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a><a className="btn btn-s" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div>
      <div aria-hidden className="mt-16 grid h-32 w-32 animate-[spin_16s_linear_infinite] place-items-center"><svg viewBox="0 0 100 100"><defs><path id="c" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs><text fontSize="9.5" letterSpacing="3" fill="currentColor"><textPath href="#c">SAY HELLO · SAY HELLO · SAY HELLO ·</textPath></text></svg></div>
      <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6 text-sm text-[var(--mute)]"><span>© {new Date().getFullYear()} {PROFILE.name}</span><a href="#top" className="underline">Back to top</a><span>Built with Next.js</span></footer>
    </div></section>
  );
}
