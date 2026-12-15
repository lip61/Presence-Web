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

  const float = (delay: number, distance = 10) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -distance, 0] },
          transition: {
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut" as const,
            delay,
          },
        };

  return (
    <section className="relative overflow-hidden">
      {/* warm ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 80% 15%, rgba(182,3,79,0.07), transparent 70%), radial-gradient(50% 50% at 5% 95%, rgba(241,235,225,0.9), transparent 70%)",
        }}
      />

      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-14 px-6 pb-28 pt-14 md:grid-cols-[1.05fr_0.95fr] md:gap-16 md:pb-32 md:pt-24">
        {/* Copy */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="eyebrow">
            Partenaire digital · Lausanne
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-7 font-display"
            style={{ fontSize: "clamp(40px, 5.8vw, 82px)", lineHeight: 1.02, letterSpacing: "-0.02em" }}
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
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-[14px] text-ash"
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

        {/* Hero photo + floating artifacts */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-6 w-full max-w-[520px] md:mt-0"
        >
          <div className="overflow-hidden rounded-[24px] border border-line shadow-soft">
            <img
              src="/images/hero.jpg"
              alt="Sculpture de locomotive verte devant la façade en briques d'un bâtiment contemporain"
              width={1500}
              height={1125}
              fetchPriority="high"
              className="h-[340px] w-full object-cover sm:h-[420px] md:h-[480px]"
            />
          </div>

          {/* Floating IA badge */}
          <motion.div
            {...float(0.4, 9)}
            className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-2 shadow-soft"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full text-[11px] font-semibold text-white" style={{ background: "var(--color-accent)" }}>
              IA
            </span>
            <span className="text-[12px] font-medium text-ink">Intégration d&apos;IA</span>
          </motion.div>

          {/* Floating stat card */}
          <motion.div
            {...float(1.1, 12)}
            className="absolute -bottom-6 right-4 rounded-[18px] border border-line bg-paper p-4 shadow-soft"
          >
            <p className="font-display text-[30px] leading-none text-ink">+30</p>
            <p className="mt-1 text-[12px] leading-tight text-slate">PME romandes<br />accompagnées</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
