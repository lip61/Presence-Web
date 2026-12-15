import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { getAllPosts, formatDate } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog : marketing digital & IA pour PME",
  description:
    "Conseils pratiques sur le marketing digital, les sites web, les applications métiers et l'IA pour les PME de Suisse romande.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <Reveal>
          <p className="eyebrow">Le blog</p>
          <h1 className="mt-5 max-w-3xl font-display font-extrabold" style={{ fontSize: "clamp(40px, 6vw, 80px)", letterSpacing: "-0.045em", lineHeight: 0.98 }}>
            Marketing digital et IA, expliqués simplement
          </h1>
          <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-slate">
            Des repères concrets pour rendre votre PME plus visible, plus rapide et
            plus efficace. Sans jargon.
          </p>
        </Reveal>

        {posts.length === 0 ? (
          <p className="mt-16 text-slate">Les premiers articles arrivent bientôt.</p>
        ) : (
          <div className="mt-16 grid grid-cols-1 gap-x-16 gap-y-2 md:grid-cols-2">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 2) * 0.08}>
                <Link href={`/blog/${post.slug}`} className="group block border-t border-line py-8">
                  <div className="flex items-center gap-3 text-[13px] text-ash">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h2 className="mt-3 font-display text-[28px] font-bold leading-tight transition-colors group-hover:text-accent" style={{ letterSpacing: "-0.03em" }}>
                    {post.title}
                  </h2>
                  <p className="mt-3 max-w-prose text-[16px] leading-relaxed text-slate">{post.excerpt}</p>
                  <span className="link-arrow mt-4 inline-flex text-[15px]">
                    Lire l&apos;article
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
