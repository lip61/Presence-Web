import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact : parlons de votre projet web ou IA",
  description:
    "Contactez Présence Web, votre agence digitale et IA à Lausanne. Premier échange sans engagement pour les PME de Suisse romande.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="border-t border-line">
      <ContactSection />
    </div>
  );
}
