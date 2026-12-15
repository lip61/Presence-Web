"use client";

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
            "radial-gradient(60% 55% at 78% 18%, rgba(182,3,79,0.07), transparent 70%), radial-gradient(50% 50% at 8% 90%, rgba(241,235,225,0.9), transparent 70%)",
        }}
      />

      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-16 px-6 pb-24 pt-14 md:grid-cols-[1.05fr_0.95fr] md:pb-32 md:pt-24">
        {/* Copy */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="eyebrow">
            Lausanne · Suisse romande
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-7 font-display"
            style={{ fontSize: "clamp(44px, 6.4vw, 88px)", lineHeight: 1.0, letterSpacing: "-0.02em" }}
          >
            Votre agence digitale et{" "}
            <em className="italic" style={{ color: "var(--color-accent)" }}>
              IA
            </em>{" "}
            à Lausanne.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-[19px] leading-relaxed text-slate"
          >
            Sites internet et applications métiers sur mesure, formation à l&apos;IA.
            Nous équipons les PME de Suisse romande pour gagner en visibilité, en
            rapidité et en efficacité.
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

        {/* Editorial artifacts */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto h-[400px] w-full max-w-[460px] md:h-[460px]"
        >
          {/* Main browser / site mockup */}
          <motion.div
            {...float(0)}
            className="absolute left-0 top-4 w-[82%] rounded-[24px] border border-line bg-paper shadow-soft"
          >
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#e7e1d7" }} />
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#e7e1d7" }} />
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#e7e1d7" }} />
              <span className="ml-3 rounded-full bg-mist px-3 py-1 text-[11px] text-ash">
                presence-web.ch
              </span>
            </div>
            <div className="p-5">
              <p className="font-display text-[22px] leading-tight text-ink">
                Un site qui vous{" "}
                <em className="italic" style={{ color: "var(--color-accent)" }}>
                  ressemble
                </em>
              </p>
              <div className="mt-3 space-y-2">
                <span className="block h-2 w-5/6 rounded-full bg-mist" />
                <span className="block h-2 w-2/3 rounded-full bg-mist" />
              </div>
              <span
                className="mt-4 inline-block rounded-full px-4 py-2 text-[12px] font-medium text-white"
                style={{ background: "var(--color-accent)" }}
              >
                Demander un devis
              </span>
              <div className="mt-5 grid grid-cols-3 gap-2">
                <span className="h-12 rounded-[10px] bg-fog" />
                <span className="h-12 rounded-[10px] bg-fog" />
                <span className="h-12 rounded-[10px] bg-fog" />
              </div>
            </div>
          </motion.div>

          {/* App métier card */}
          <motion.div
            {...float(1.2, 14)}
            className="absolute bottom-2 right-0 w-[56%] rounded-[20px] border border-line bg-ink p-4 text-white shadow-soft"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/50">
              Application métier
            </p>
            <p className="mt-2 text-[26px] font-medium" style={{ fontFamily: "var(--font-display)" }}>
              − 6 h / sem.
            </p>
            <p className="text-[11px] text-white/55">de saisie en moins</p>
            <div className="mt-3 flex items-end gap-1.5">
              {[40, 64, 48, 80, 58, 92].map((h, i) => (
                <span
                  key={i}
                  className="w-full rounded-t-[3px]"
                  style={{
                    height: `${h}%`,
                    minHeight: 8,
                    maxHeight: 40,
                    background: i === 5 ? "var(--color-accent)" : "rgba(255,255,255,0.18)",
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Floating IA badge */}
          <motion.div
            {...float(0.6, 9)}
            className="absolute right-2 top-0 flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2.5 shadow-soft"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full text-[11px] font-semibold text-white" style={{ background: "var(--color-accent)" }}>
              IA
            </span>
            <span className="text-[12px] font-medium text-ink">Formation &amp; automatisation</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
