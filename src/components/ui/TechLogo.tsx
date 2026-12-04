import { SKILLS } from "@/lib/data";
const BRAND = new Set(SKILLS.filter(s => s.logo).map(s => s.logo as string));
export const isBrand = (l?: string) => !!l && BRAND.has(l);
export default function TechLogo({ logo, name, size = 20 }: { logo?: string; name: string; size?: number }) {
  if (!isBrand(logo)) return <span aria-hidden style={{ width: size, height: size, fontSize: size * .5 }} className="inline-grid place-items-center rounded-full bg-[var(--soft)] font-[var(--font-mono)] font-semibold">{name.slice(0, 2)}</span>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/logos/${logo}.svg`} alt="" width={size} height={size} loading="lazy" style={{ width: size, height: size }} />;
}
