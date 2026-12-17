/* eslint-disable @next/next/no-img-element */
import { Reveal } from "@/components/Reveal";

type Offre = {
  n: string;
  title: string;
  text: string;
  tags: string[];
  image: string;
  alt: string;
};

const offres: Offre[] = [
  {
    n: "01",
    title: "Création de site internet sur mesure",
    text: "Un site qui vous ressemble, rapide et simple à faire vivre. On choisit la technologie selon votre besoin, pas l'inverse.",
    tags: ["Pensé mobile", "Référencement soigné", "Facile à mettre à jour"],
    image: "/images/services/site.jpg",
    alt: "Création de maquettes de sites internet sur deux écrans",
  },
  {
    n: "02",
    title: "Développement d'applications métiers",
    text: "Vos fichiers Excel partagés et vos tâches répétitives deviennent un outil clair, taillé pour votre façon de travailler.",
    tags: ["Devis, planning, CRM", "Automatisations et IA", "Connecté à vos outils"],
    image: "/images/services/application.jpg",
    alt: "Équipe travaillant sur des outils métiers au bureau",
  },
  {
    n: "03",
    title: "Formation digitale et IA pour PME",
    text: "Un bon outil ne sert à rien si personne ne s'en sert. On forme vos équipes pour qu'elles deviennent autonomes.",
    tags: ["Sur place ou à distance", "Vos cas réels", "IA au quotidien"],
    image: "/images/services/formation.jpg",
    alt: "Formateur animant une session pour une équipe de PME",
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
              <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-fog transition-all duration-300 hover:-translate-y-1 hover:border-ink/15 hover:shadow-soft">
                <div className="relative h-36 w-full overflow-hidden">
                  <img
                    src={o.image}
                    alt={o.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-2.5 py-1 font-mono text-[12px] text-ink backdrop-blur-sm">
                    {o.n} / 03
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-[29px] leading-[1.1]" style={{ letterSpacing: "-0.015em" }}>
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
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
