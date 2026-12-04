# Dishan Gimhan — Talking-Video Portfolio
Next.js 15 · React 19 · TypeScript · Tailwind 4 · Lenis. First-load JS ≈ 120 kB.

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Sections
| # | Section | Where | Motion |
|---|---|---|---|
| – | Hero | hero/Hero.tsx | looping talking video; voice pauses when <35% visible |
| 01 | About | IdCard in sections/Sections.tsx | lanyard pendulum, 3D flip |
| 02 | Skills | Skills | periodic table, diagonal wave, inspector |
| 03 | Work | Work | expanding accordion |
| 04 | Highlights | Highlights | pinned horizontal gallery, count-up |
| 05 | Experience | Experience | scroll-drawn timeline |
| 06 | Contact | Contact | letter hop, copy-email chip |

Certifications and Achievements are omitted (no résumé data). "Highlights" uses résumé facts only.
All content is in src/lib/data.ts. Add project GitHub links there (PROJECTS[0].github).

## Rebuild the hero video
    python scripts/build-hero-assets.py intro.mp4 [x y w h]
Needs ffmpeg + numpy. Crops 4:5 around the person, whitens the backdrop, cross-fades last 0.5 s into first 0.5 s (audio sample-accurately in numpy), writes public/hero/hero.mp4 and hero.webm.

## Credits
Logos: devicon (MIT), licence in public/logos/LICENSE-devicon.txt. Fonts: Inter Tight, Instrument Serif, JetBrains Mono (SIL OFL, via Fontsource).
