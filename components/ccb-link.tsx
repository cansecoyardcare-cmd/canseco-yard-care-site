import { CCB } from "@/lib/site";
import { cn } from "@/components/ui";

const TEXT_LINK =
  "font-semibold text-forest-800 underline decoration-forest-700/40 underline-offset-2 hover:text-forest-950 hover:decoration-forest-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700";

const LIGHT_LINK =
  "font-semibold text-cream underline decoration-cream/50 underline-offset-2 hover:text-gold-500 hover:decoration-gold-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500";

/** Gold pill, matching Badge, so the license sits in the trust row without an underline. */
const CHIP_LINK =
  "inline-flex items-center whitespace-nowrap rounded-full border border-gold-600/40 bg-gold-500 px-3 py-1 text-xs font-semibold leading-5 text-forest-950 no-underline shadow-sm transition-colors hover:bg-gold-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 focus-visible:ring-offset-2";

export function CcbLink({
  className = "",
  newTabLabel = " (opens in a new tab)",
  variant = "text",
  tone = "default",
}: {
  className?: string;
  newTabLabel?: string;
  variant?: "text" | "chip";
  tone?: "default" | "light";
}) {
  const textLink = tone === "light" ? LIGHT_LINK : TEXT_LINK;
  return (
    <a
      href={CCB.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(variant === "chip" ? CHIP_LINK : textLink, className)}
    >
      {CCB.label}
      <span className="sr-only">{newTabLabel}</span>
    </a>
  );
}

export function LicenseTrust({
  prefix,
  className = "",
  linkClassName = "",
  newTabLabel,
  tone = "default",
}: {
  prefix: string;
  className?: string;
  linkClassName?: string;
  newTabLabel?: string;
  tone?: "default" | "light";
}) {
  return (
    <span className={className}>
      {prefix}
      {" · "}
      <CcbLink className={linkClassName} newTabLabel={newTabLabel} tone={tone} />
    </span>
  );
}
