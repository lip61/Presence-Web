import { Reveal } from "@/components/Reveal";

type Offre = {
  n: string;
  title: string;
  text: string;
  tags: string[];
  visual: React.ReactNode;
};

/* Site mockup */
const SiteVisual = (
  <div className="h-full w-full rounded-[16px] border border-line bg-paper p-3">
    <div className="flex items-center gap-1.5 border-b border-line pb-2">
      <span className="h-2 w-2 rounded-full bg-mist" />
      <span className="h-2 w-2 rounded-full bg-mist" />
      <span className="h-2 w-2 rounded-full bg-mist" />
    </div>
    <div className="mt-3 flex gap-3">
      <div className="flex-1 space-y-1.5">
        <span className="block h-2.5 w-4/5 rounded-full bg-ink/80" />
        <span className="block h-1.5 w-full rounded-full bg-mist" />
        <span className="block h-1.5 w-3/4 rounded-full bg-mist" />
        <span className="mt-2 block h-4 w-16 rounded-full" style={{ background: "var(--color-accent)" }} />
      </div>
      <span className="h-14 w-14 rounded-[10px] bg-fog" />
    </div>
  </div>
);

/* App métier dashboard */
const AppVisual = (
  <div className="flex h-full w-full gap-2 rounded-[16px] border border-line bg-paper p-3">
    <div className="flex w-10 flex-col gap-1.5">
      <span className="h-1.5 w-full rounded-full bg-mist" />
      <span className="h-1.5 w-full rounded-full bg-mist" />
      <span className="h-1.5 w-2/3 rounded-full" style={{ background: "var(--color-accent)" }} />
      <span className="h-1.5 w-full rounded-full bg-mist" />
    </div>
    <div className="flex flex-1 items-end gap-1.5 border-l border-line pl-3">
      {[45, 70, 55, 85, 62, 95].map((h, i) => (
        <span
          key={i}
          className="w-full rounded-t-[3px]"
          style={{ height: `${h}%`, background: i === 5 ? "var(--color-accent)" : "var(--color-mist)" }}
        />
      ))}
    </div>
  </div>
);

/* Formation / IA */
const FormationVisual = (
  <div className="flex h-full w-full flex-col justify-center gap-2 rounded-[16px] border border-line bg-paper p-4">
    <div className="flex items-start gap-2">
      <span className="h-6 w-6 shrink-0 rounded-full bg-fog" />
      <span className="rounded-[10px] rounded-tl-sm bg-mist px-3 py-2 text-[10px] text-ash">
        Comment gagner du temps ?
      </span>
    </div>
    <div className="flex items-start justify-end gap-2">
      <span className="rounded-[10px] rounded-tr-sm px-3 py-2 text-[10px] text-white" style={{ background: "var(--color-accent)" }}>
        Automatisons vos relances.
      </span>
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[9px] font-semibold text-white" style={{ background: "var(--color-ink)" }}>
        IA
      </span>
    </div>
  </div>
);

const offres: Offre[] = [
  {
    n: "01",
    title: "Création de site internet sur mesure",
    text: "Un site qui vous ressemble, rapide et simple à faire vivre. On choisit la technologie selon votre besoin, pas l'inverse.",
    tags: ["Pensé mobile", "Référencement soigné", "Facile à mettre à jour"],
    visual: SiteVisual,
  },
  {
    n: "02",
    title: "Développement d'applications métiers",
    text: "Vos fichiers Excel partagés et vos tâches répétitives deviennent un outil clair, taillé pour votre façon de travailler.",
    tags: ["Devis, planning, CRM", "Automatisations et IA", "Connecté à vos outils"],
    visual: AppVisual,
  },
  {
    n: "03",
    title: "Formation digitale et IA pour PME",
    text: "Un bon outil ne sert à rien si personne ne s'en sert. On forme vos équipes pour qu'elles deviennent autonomes.",
    tags: ["Sur place ou à distance", "Vos cas réels", "IA au quotidien"],
    visual: FormationVisual,
  },
];

export function Offres() {
  return (
    <section id="offres" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Nos offres</p>
            <h2 className="mt-6 font-display" style={{ fontSize: "clamp(34px, 4.8vw, 60px)", letterSpacing: "-0.02em", lineHeight: 1.04 }}>
              Création de sites, applications métiers et formation digitale
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-xs">
            <p className="text-[17px] leading-relaxed text-slate">
              Choisissez ce dont vous avez besoin, ou combinez les trois. On s&apos;occupe du reste.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
          {offres.map((o, i) => (
            <Reveal key={o.n} delay={i * 0.08}>
              <article className="flex h-full flex-col rounded-[24px] border border-line bg-fog p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/15 hover:shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12px] text-ash">{o.n} / 03</span>
                </div>
                <div className="mt-4 h-32">{o.visual}</div>
                <h3 className="mt-6 font-display text-[26px] leading-tight" style={{ letterSpacing: "-0.015em" }}>
                  {o.title}
                </h3>
                <p className="mt-3 text-[16px] leading-relaxed text-slate">{o.text}</p>
                <ul className="mt-auto flex flex-col gap-2.5 border-t border-line pt-5 text-[15px] text-ink">
                  {o.tags.map((t) => (
                    <li key={t} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--color-accent)" }} />
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
