import { Reveal } from "@/components/Reveal";

const steps = [
  {
    n: "01",
    title: "Comprendre",
    text: "On vient chez vous, on écoute, on observe comment vous travaillez. Vous repartez avec un périmètre clair et un budget précis.",
  },
  {
    n: "02",
    title: "Construire",
    text: "On développe par étapes courtes. Vous voyez le résultat avancer et vous ajustez en cours de route.",
  },
  {
    n: "03",
    title: "Transmettre",
    text: "On forme vos équipes et on reste disponibles. Votre outil vit et évolue avec vous.",
  },
];

export function Methode() {
  return (
    <section id="methode" className="scroll-mt-24 border-t border-line bg-sand">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <Reveal>
          <p className="eyebrow">Méthode</p>
          <h2 className="mt-6 max-w-2xl font-display" style={{ fontSize: "clamp(34px, 4.8vw, 60px)", letterSpacing: "-0.02em", lineHeight: 1.04 }}>
            Notre méthode pour votre projet web, en{" "}
            <em className="italic" style={{ color: "var(--color-accent)" }}>
              trois étapes
            </em>
          </h2>
          <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-slate">
            Pas de jargon ni de surprise. Vous savez à chaque étape ce qui se passe et ce que ça coûte.
          </p>
        </Reveal>

        <ol className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <li className="flex flex-col gap-3.5 border-t border-ink pt-6">
                <span className="font-mono text-[13px] font-medium text-accent">{s.n}</span>
                <h3 className="font-display text-[32px] leading-tight" style={{ letterSpacing: "-0.015em" }}>
                  {s.title}
                </h3>
                <p className="text-[17px] leading-relaxed text-slate">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
