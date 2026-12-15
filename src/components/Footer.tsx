import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-[15px] leading-relaxed text-slate">
              Agence digitale et IA à Lausanne. Nous équipons les PME de Suisse romande :
              sites internet, applications métiers et formation à l&apos;IA.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:gap-16">
            <nav aria-label="Navigation du pied de page" className="flex min-w-0 flex-col gap-3">
              <p className="text-[13px] font-semibold uppercase tracking-wider text-ash">Navigation</p>
              {site.nav.map((item) => (
                <Link key={item.href} href={item.href} className="text-[15px] text-slate transition-colors hover:text-ink">
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex min-w-0 flex-col gap-3">
              <p className="text-[13px] font-semibold uppercase tracking-wider text-ash">Contact</p>
              <a href={`mailto:${site.email}`} className="text-[15px] break-words text-slate transition-colors hover:text-ink">
                {site.email}
              </a>
              <p className="text-[15px] text-slate">{site.city}, {site.region}</p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                <a href={site.socials.linkedin} className="text-[15px] text-slate transition-colors hover:text-ink" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href={site.socials.instagram} className="text-[15px] text-slate transition-colors hover:text-ink" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href={site.socials.facebook} className="text-[15px] text-slate transition-colors hover:text-ink" target="_blank" rel="noopener noreferrer">Facebook</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-[14px] text-ash sm:flex-row sm:items-center">
          <span>© 2026 Présence Web, Lausanne</span>
          <span>Conçu et développé en Suisse romande.</span>
        </div>
      </div>
    </footer>
  );
}
