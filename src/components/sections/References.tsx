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
    <section id="references" className="scroll-mt-24 border-t border-line bg-fog">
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

        <Reveal delay={0.1}>
          <ul className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {clients.map((c) => (
              <li
                key={c.file}
                className="flex h-24 items-center justify-center rounded-[16px] border border-line bg-paper px-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft"
              >
                <img
                  src={`/images/clients/${c.file}.svg`}
                  alt={`Logo ${c.name}`}
                  loading="lazy"
                  className="max-h-12 w-auto max-w-full object-contain opacity-90 transition-opacity duration-300 hover:opacity-100"
                />
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6">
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
