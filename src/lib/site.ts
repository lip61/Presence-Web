export const site = {
  name: "Présence Web",
  url: "https://presence-web.ch",
  defaultTitle: "Agence web & IA à Lausanne pour les PME | Présence Web",
  description:
    "Agence digitale et IA à Lausanne. Sites internet et applications métiers sur mesure, formation à l'IA pour les PME de Suisse romande.",
  // TODO: confirmer l'adresse de contact réelle de l'agence
  email: "contact@presence-web.ch",
  city: "Lausanne",
  region: "Suisse romande",
  socials: {
    linkedin: "https://www.linkedin.com/company/p-w",
    instagram: "https://www.instagram.com/agencepresenceweb",
    facebook: "https://www.facebook.com/agencepresenceweb",
  },
  nav: [
    { label: "Offres", href: "/#offres" },
    { label: "Méthode", href: "/#methode" },
    { label: "Références", href: "/#references" },
    { label: "Blog", href: "/blog" },
    { label: "À propos", href: "/a-propos" },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
