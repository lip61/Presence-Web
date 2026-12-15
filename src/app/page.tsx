import { Hero } from "@/components/sections/Hero";
import { Offres } from "@/components/sections/Offres";
import { Methode } from "@/components/sections/Methode";
import { References } from "@/components/sections/References";
import { Faq } from "@/components/sections/Faq";
import { ContactSection } from "@/components/sections/ContactSection";
import { site } from "@/lib/site";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.email,
  areaServed: "Suisse romande",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lausanne",
    addressRegion: "Vaud",
    addressCountry: "CH",
  },
  sameAs: [site.socials.linkedin, site.socials.instagram, site.socials.facebook],
};

export default function Home() {
  return (
    <>
      <Hero />
      <Offres />
      <Methode />
      <References />
      <Faq />
      <ContactSection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
    </>
  );
}
