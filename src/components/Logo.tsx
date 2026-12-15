import Link from "next/link";

type LogoProps = {
  variant?: "default" | "light";
  className?: string;
  showWordmark?: boolean;
};

export function Logo({ variant = "default", className = "", showWordmark = true }: LogoProps) {
  const wordColor = variant === "light" ? "#ffffff" : "var(--color-ink)";

  return (
    <Link
      href="/"
      aria-label="Présence Web, accueil"
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <span
        aria-hidden="true"
        className="grid h-9 w-9 place-items-center rounded-full"
        style={{ background: "var(--color-accent)" }}
      >
        <span
          className="font-display text-[13px] font-extrabold leading-none tracking-tight text-white"
          style={{ letterSpacing: "-0.03em" }}
        >
          PW
        </span>
      </span>
      {showWordmark && (
        <span
          className="font-display text-[18px] font-bold leading-none"
          style={{ color: wordColor, letterSpacing: "-0.02em" }}
        >
          Présence&nbsp;Web
        </span>
      )}
    </Link>
  );
}
