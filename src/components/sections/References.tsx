/* eslint-disable @next/next/no-img-element */
import { Reveal } from "@/components/Reveal";

const clients = [
  { name: "Fnac", file: "fnac" },
  { name: "Payot", file: "payot" },
  { name: "Loterie Romande", file: "loterie-romande" },
  { name: "BCU Lausanne", file: "bcu-lausanne" },
  { name: "Fairmont Le Montreux Palace", file: "fairmont" },
  { name: "Naville", file: "naville" },
  { name: "Synlab", file: "synlab" },
  { name: "Nature & Découvertes", file: "nature-decouvertes" },
  { name: "3R Réseau Radiologique Romand", file: "3r" },
  { name: "Dynapresse", file: "dynapresse" },
  { name: "Le Livre sur les Quais, Morges", file: "livre-quais-morges" },
  { name: "Men at Work", file: "men-at-work" },
  { name: "ASCA", file: "asca" },
  { name: "Maison Santé Chablais", file: "maison-sante-chablais" },
  { name: "Women in Action Worldwide", file: "women-action-worldwide" },
];

// Duplicated once so the CSS marquee can loop seamlessly.
const marqueeClients = [...clients, ...clients];

const temoignages = [
  {
    quote:
      "Une équipe dynamique, réactive et, surtout, à notre écoute, qui nous a permis de mettre nos idées digitales en pratique.",
    name: "Philippe Muller",
    role: "Directeur, CLEM",
  },
  {
    quote:
      "Avec Présence Web, nous avons une communication fluide et directe. J'apprécie en particulier collaborer avec des gens passionnés comme ils le sont !",
    name: "Jonathan Cooper",
    role: "JSC CrossFit",
  },
];

export function References() {
  return (
    <section id="references" className="scroll-mt-24 overflow-hidden border-t border-line bg-fog">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <Reveal>
          <p className="eyebrow">Références</p>
          <h2 className="mt-6 max-w-2xl font-display" style={{ fontSize: "clamp(34px, 4.8vw, 60px)", letterSpacing: "-0.02em", lineHeight: 1.04 }}>
            Ils nous ont fait{" "}
            <em className="italic" style={{ color: "var(--color-accent)" }}>
              confiance
            </em>{" "}
            en Suisse romande
          </h2>
        </Reveal>
      </div>

      {/* Logo carousel (full-bleed, auto-scrolling, pauses on hover) */}
      <Reveal delay={0.1}>
        <div
          className="marquee relative pb-24 md:pb-32"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
          }}
        >
          <ul className="marquee-track items-center">
            {marqueeClients.map((c, i) => (
              <li
                key={`${c.file}-${i}`}
                aria-hidden={i >= clients.length ? true : undefined}
                className="mr-5 flex h-28 w-60 shrink-0 items-center justify-center rounded-[18px] border border-line bg-paper px-6 shadow-[0_1px_2px_rgba(28,27,25,0.03)]"
              >
                <img
                  src={`/images/clients/${c.file}.svg`}
                  alt={`Logo ${c.name}`}
                  className="max-h-16 w-auto max-w-full object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <div className="mx-auto max-w-[1200px] px-6 pb-24 md:pb-32">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6">
          {temoignages.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col gap-6 rounded-[24px] border border-line bg-paper p-8">
                <blockquote className="font-display text-[22px] italic leading-snug text-ink">
                  «&nbsp;{t.quote}&nbsp;»
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 text-[15px] text-slate">
                  <span className="grid h-10 w-10 place-items-center rounded-full text-[13px] font-semibold text-white" style={{ background: "var(--color-accent)" }}>
                    {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                  </span>
                  <span>
                    <strong className="block font-semibold text-ink">{t.name}</strong>
                    {t.role}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
