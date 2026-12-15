import { Reveal } from "@/components/Reveal";

const clients = [
  "Fnac",
  "Payot",
  "Loterie Romande",
  "BCU Lausanne",
  "Fairmont Montreux Palace",
  "Naville",
  "Synlab",
  "Nature & Découvertes",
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
    <section id="references" className="on-dark scroll-mt-24 text-white" style={{ background: "var(--color-ink)" }}>
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <Reveal>
          <p className="eyebrow" style={{ color: "#fff" }}>Références</p>
          <h2 className="mt-5 max-w-2xl font-display font-bold" style={{ fontSize: "clamp(34px, 4.6vw, 58px)", letterSpacing: "-0.04em" }}>
            Ils nous ont fait confiance en Suisse romande
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-3 font-display text-[clamp(26px,3.6vw,44px)] font-medium leading-tight text-white/45" style={{ letterSpacing: "-0.03em" }}>
            {clients.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          {temoignages.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="flex flex-col gap-6 border-t border-white/25 pt-8">
                <blockquote className="font-display text-[19px] font-medium leading-snug">
                  «&nbsp;{t.quote}&nbsp;»
                </blockquote>
                <figcaption className="text-[15px] text-white/70">
                  <strong className="block font-semibold text-white">{t.name}</strong>
                  {t.role}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
