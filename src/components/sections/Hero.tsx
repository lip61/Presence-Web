"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  };
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      {/* Background photo */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-no-repeat"
          style={{
            backgroundImage: "url(/images/hero.jpg)",
            backgroundSize: "175%",
            backgroundPosition: "10% 82%",
          }}
        />
        {/* Paper gradient for text legibility (left to right) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(110deg, var(--color-paper) 0%, rgba(255,255,255,0.92) 34%, rgba(255,255,255,0.52) 56%, rgba(255,255,255,0.08) 82%, rgba(255,255,255,0) 100%)",
          }}
        />
        {/* Stronger wash on mobile where text spans full width */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.74) 55%, rgba(255,255,255,0.62) 100%)",
          }}
        />
        {/* Subtle brand glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(42% 48% at 90% 14%, rgba(182,3,79,0.06), transparent 70%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 py-28 md:py-40">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >
          <motion.p variants={item} className="eyebrow">
            Partenaire digital · Lausanne
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-7 font-display"
            style={{ fontSize: "clamp(42px, 6vw, 88px)", lineHeight: 1.0, letterSpacing: "-0.02em" }}
          >
            Votre{" "}
            <em className="italic" style={{ color: "var(--color-accent)" }}>
              partenaire
            </em>{" "}
            digital, du site web à l&apos;IA.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-[19px] leading-relaxed text-slate"
          >
            Création de site web, visibilité en ligne, intégration de l&apos;IA et
            optimisation de vos processus. Le partenaire digital des PME de Suisse
            romande, à chaque étape de leur croissance.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-3">
            <Link href="/#contact" className="btn btn-accent">
              Réserver un premier échange
            </Link>
            <Link href="/#offres" className="btn btn-ghost">
              Voir nos offres
            </Link>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-[14px] text-slate"
          >
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--color-accent)" }} />
              Près de 20 ans d&apos;expérience
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--color-accent)" }} />
              +30 PME romandes accompagnées
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
