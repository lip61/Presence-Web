import { Reveal } from "@/components/Reveal";

type Offre = {
  n: string;
  title: string;
  text: string;
  tags: string[];
  icon: React.ReactNode;
};

const offres: Offre[] = [
  {
    n: "01",
    title: "Création de site internet sur mesure",
    text: "Un site qui vous ressemble, rapide et simple à faire vivre. On choisit la technologie selon votre besoin, pas l'inverse.",
    tags: ["Pensé mobile", "Référencement soigné", "Facile à mettre à jour"],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 8h18M8 21h8M12 18v3" />
      </svg>
    ),
  },
  {
    n: "02",
    title: "Développement d'applications métiers",
    text: "Vos fichiers Excel partagés et vos tâches répétitives deviennent un outil clair, taillé pour votre façon de travailler.",
    tags: ["Devis, planning, CRM", "Automatisations et IA", "Connecté à vos outils"],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <path d="M17.5 14v7M14 17.5h7" />
      </svg>
    ),
  },
  {
    n: "03",
    title: "Formation digitale et IA pour PME",
    text: "Un bon outil ne sert à rien si personne ne s'en sert. On forme vos équipes pour qu'elles deviennent autonomes.",
    tags: ["Sur place ou à distance", "Vos cas réels", "IA au quotidien"],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 8l10-5 10 5-10 5-10-5z" />
        <path d="M6 10v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
      </svg>
    ),
  },
];

export function Offres() {
  return (
    <section id="offres" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Nos offres</p>
            <h2 className="mt-5 font-display font-bold" style={{ fontSize: "clamp(34px, 4.6vw, 58px)", letterSpacing: "-0.04em" }}>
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
              <article className="flex h-full flex-col gap-4 rounded-[24px] border border-line bg-fog p-8 transition-colors hover:border-ink/20">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-[14px] text-accent" style={{ background: "rgba(212,1,82,0.08)" }}>
                    {o.icon}
                  </span>
                  <span className="font-mono text-[13px] text-ash">{o.n}</span>
                </div>
                <h3 className="mt-2 font-display text-[24px] font-bold leading-tight" style={{ letterSpacing: "-0.03em" }}>
                  {o.title}
                </h3>
                <p className="text-[16px] leading-relaxed text-slate">{o.text}</p>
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
