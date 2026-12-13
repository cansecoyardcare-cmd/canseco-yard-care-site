import { SOCIAL_LINKS } from "@/lib/site";

export function SocialLinks({
  className = "",
  tone = "default",
}: {
  className?: string;
  tone?: "default" | "light";
}) {
  const linkClass =
    tone === "light"
      ? "inline-flex min-h-11 items-center text-sm font-semibold text-cream underline decoration-cream/40 underline-offset-2 hover:text-gold-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
      : "inline-flex min-h-11 items-center text-sm font-semibold text-forest-800 underline decoration-forest-700/30 underline-offset-2 hover:text-forest-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700";

  return (
    <nav aria-label="Social media">
      <ul className={className}>
        {SOCIAL_LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {link.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
