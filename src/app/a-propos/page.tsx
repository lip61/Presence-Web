import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "À propos : deux fondateurs, aucun intermédiaire",
  description:
    "Présence Web, c'est Felipe Roy et Enrique Thurre : une agence digitale et IA à Lausanne au service des PME de Suisse romande. Comprendre, construire, transmettre.",
  alternates: { canonical: "/a-propos" },
};

const piliers = [
  {
    title: "Deux fondateurs, aucun intermédiaire",
    text: "Vous parlez directement aux personnes qui conçoivent et réalisent votre projet. Un savoir-faire d'agence, sans les frais ni la lenteur d'une grande structure.",
  },
  {
    title: "Près de 20 ans dans le digital",
    text: "Sites, acquisition, formation, IA : nous avons accompagné plus de 30 PME romandes et formé des dizaines de collaborateurs. L'expérience au service de votre métier.",
  },
  {
    title: "La transmission comme signature",
    text: "On ne vous rend pas dépendants. On forme vos équipes pour qu'elles deviennent autonomes sur leurs outils et sur l'IA.",
  },
];

export default function APropos() {
  return (
    <>
      <section className="border-t border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <Reveal>
            <p className="eyebrow">À propos</p>
            <h1 className="mt-5 max-w-4xl font-display font-extrabold" style={{ fontSize: "clamp(40px, 6.4vw, 92px)", letterSpacing: "-0.045em", lineHeight: 0.97 }}>
              Une équipe digitale à taille humaine, à Lausanne.
            </h1>
            <p className="mt-8 max-w-2xl text-[20px] leading-relaxed text-slate">
              Présence Web, c&apos;est Felipe Roy et Enrique Thurre. Deux associés qui
              aident les PME, les indépendants et les associations de Suisse romande à
              gagner en visibilité, en rapidité et en efficacité, grâce au web et à l&apos;IA.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-fog">
        <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-28">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
            {piliers.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className="flex flex-col gap-3.5 border-t-2 border-ink pt-6">
                  <h2 className="font-display text-[26px] font-bold leading-tight" style={{ letterSpacing: "-0.03em" }}>
                    {p.title}
                  </h2>
                  <p className="text-[17px] leading-relaxed text-slate">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-28">
          <Reveal>
            <h2 className="max-w-2xl font-display font-bold" style={{ fontSize: "clamp(32px, 4.4vw, 54px)", letterSpacing: "-0.04em" }}>
              Comprendre, construire, transmettre.
            </h2>
            <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-slate">
              C&apos;est notre méthode, et c&apos;est aussi notre façon de voir le métier.
              On vient chez vous, on écoute, on observe comment vous travaillez. On
              construit par étapes courtes, pour que vous voyiez le résultat avancer.
              Puis on forme vos équipes et on reste disponibles, pour que votre outil
              vive et évolue avec vous.
            </p>
            <Link href="/#contact" className="btn btn-accent mt-10">
              Faisons connaissance
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
