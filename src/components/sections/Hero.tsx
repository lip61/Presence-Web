"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const services = [
  { n: "01", label: "Sites internet", accent: false },
  { n: "02", label: "Applications métiers", accent: true },
  { n: "03", label: "Formation digitale & IA", accent: false },
];

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-end gap-14 px-6 pb-24 pt-16 md:grid-cols-[3fr_2fr] md:pb-32 md:pt-24">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="eyebrow">
            {/* eslint-disable-next-line react/no-unescaped-entities */}
            Lausanne · Suisse romande
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-7 font-display font-extrabold"
            style={{ fontSize: "clamp(46px, 7vw, 100px)", lineHeight: 0.95, letterSpacing: "-0.045em" }}
          >
            Votre agence digitale et <span style={{ color: "var(--color-accent)" }}>IA</span> à Lausanne.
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
        </motion.div>

        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-3 rounded-[24px] p-7 text-white"
          style={{ background: "var(--color-ink)" }}
        >
          <p className="mb-2 font-mono text-[12px] uppercase tracking-[0.08em] text-white/50">
            Présence Web / ce qu&apos;on construit
          </p>
          {services.map((s) => (
            <div
              key={s.n}
              className="flex items-center justify-between rounded-[14px] px-5 py-4"
              style={{
                background: s.accent ? "var(--color-accent)" : "rgba(255,255,255,0.05)",
                border: s.accent ? "none" : "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <span className="text-[17px] font-medium">{s.label}</span>
              <span className="font-mono text-[12px] text-white/60">{s.n}</span>
            </div>
          ))}
          <p className="mt-2 text-[14px] leading-relaxed text-white/60">
            Près de 20 ans d&apos;expérience dans le digital, au service de votre métier.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
