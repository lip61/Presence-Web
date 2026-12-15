import { Reveal } from "@/components/Reveal";

export const faqItems = [
  {
    q: "Combien coûte un site internet pour une PME en Suisse romande ?",
    a: "Le prix juste. Deux fondateurs, aucun intermédiaire : vous profitez d'un savoir-faire d'agence sans les frais de structure d'une grande agence. Vous recevez un devis clair, validé ensemble avant de commencer, et un projet pensé pour être rentable pour votre entreprise.",
  },
  {
    q: "WordPress ou site sur mesure : que choisir ?",
    a: "Les deux se défendent. WordPress convient si vous publiez souvent et voulez gérer vos contenus vous-même. Un site codé sur mesure est plus rapide et demande moins de maintenance. On vous conseille selon votre usage.",
  },
  {
    q: "Qu'est-ce qu'une application métier ?",
    a: "Un outil conçu pour un processus précis de votre entreprise : devis, planning, suivi de chantier, portail client. Elle remplace les fichiers Excel partagés et les ressaisies, et se connecte à vos outils existants.",
  },
  {
    q: "Formez-vous nos équipes à l'IA ?",
    a: "Oui. Nous formons vos collaborateurs à utiliser l'IA au quotidien (rédaction, recherche, automatisation de tâches) sur leurs vrais cas de travail, dans vos locaux ou à distance.",
  },
  {
    q: "Dans quelle région intervenez-vous ?",
    a: "Nous sommes basés à Lausanne et accompagnons PME, indépendants et associations dans le canton de Vaud, à Genève, en Valais, à Fribourg et à Neuchâtel.",
  },
];

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section id="faq" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <Reveal>
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-6 max-w-2xl font-display" style={{ fontSize: "clamp(34px, 4.8vw, 60px)", letterSpacing: "-0.02em", lineHeight: 1.04 }}>
            Questions fréquentes sur votre projet web
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-16 md:grid-cols-2">
          {faqItems.map((item, i) => (
            <Reveal key={item.q} delay={(i % 2) * 0.08}>
              <details className="group border-t border-line py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[20px] font-semibold leading-snug marker:content-none">
                  {item.q}
                  <span className="mt-1 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                      <path d="M10 4v12M4 10h12" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 max-w-prose text-[16px] leading-relaxed text-slate">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
