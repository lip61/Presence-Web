"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const besoins = [
  "Site web sur mesure",
  "Application métier",
  "Formation digitale & IA",
  "Je ne sais pas encore",
];

export function ContactSection() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [besoin, setBesoin] = useState(besoins[0]);
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = `Demande de projet : ${besoin}`;
    const body = [
      `Nom : ${nom}`,
      `E-mail : ${email}`,
      `Besoin : ${besoin}`,
      "",
      message,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  const inputClass =
    "w-full rounded-[12px] border border-line bg-paper px-4 py-3.5 text-[16px] text-ink outline-none transition-colors focus:border-accent";
  const labelClass = "flex flex-col gap-2 text-[14px] font-medium text-ink";

  return (
    <section id="contact" className="scroll-mt-24 border-t border-line" style={{ background: "var(--color-wash)" }}>
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 py-24 md:grid-cols-2 md:gap-16 md:py-32">
        <div className="flex flex-col gap-5">
          <p className="eyebrow">Contact</p>
          <h2 className="font-display" style={{ fontSize: "clamp(40px, 5.2vw, 68px)", letterSpacing: "-0.02em", lineHeight: 1.02 }}>
            Un projet en{" "}
            <em className="italic" style={{ color: "var(--color-accent)" }}>
              tête
            </em>{" "}
            ?
          </h2>
          <p className="max-w-md text-[18px] leading-relaxed text-slate">
            Parlez-nous de votre activité. On revient vers vous avec une première
            piste concrète, sans engagement.
          </p>
          <p className="mt-2 text-[16px] text-slate">
            Ou écrivez-nous directement :{" "}
            <a href={`mailto:${site.email}`} className="link-arrow">
              {site.email}
            </a>
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-4 rounded-[24px] border border-line bg-paper p-7 sm:grid-cols-2"
        >
          <label className={labelClass}>
            Nom
            <input
              type="text"
              name="nom"
              autoComplete="name"
              required
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              className={inputClass}
            />
          </label>
          <label className={labelClass}>
            E-mail
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </label>
          <label className={`${labelClass} sm:col-span-2`}>
            Votre besoin
            <select
              name="besoin"
              value={besoin}
              onChange={(e) => setBesoin(e.target.value)}
              className={inputClass}
            >
              {besoins.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>
          <label className={`${labelClass} sm:col-span-2`}>
            Message
            <textarea
              name="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`${inputClass} resize-y`}
            />
          </label>
          <button type="submit" className="btn btn-accent justify-self-start sm:col-span-2">
            Envoyer ma demande
          </button>
        </form>
      </div>
    </section>
  );
}
