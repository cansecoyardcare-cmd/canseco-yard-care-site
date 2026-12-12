import { SOCIAL_LINKS } from "@/lib/site";

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="Social media">
      <ul className={className}>
        {SOCIAL_LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-slate-800 underline decoration-slate-300 underline-offset-2 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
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
