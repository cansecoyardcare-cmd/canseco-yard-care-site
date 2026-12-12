import { CCB } from "@/lib/site";
import { cn } from "@/components/ui";

const TEXT_LINK =
  "font-semibold text-slate-900 underline decoration-slate-300 underline-offset-2 hover:decoration-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300";

/** Matches Badge so the license sits in the hero row without a second border or underline. */
const CHIP_LINK =
  "inline-flex items-center whitespace-nowrap rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium leading-5 text-slate-700 no-underline shadow-sm transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300";

export function CcbLink({
  className = "",
  newTabLabel = " (opens in a new tab)",
  variant = "text",
}: {
  className?: string;
  newTabLabel?: string;
  variant?: "text" | "chip";
}) {
  return (
    <a
      href={CCB.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(variant === "chip" ? CHIP_LINK : TEXT_LINK, className)}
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
}: {
  prefix: string;
  className?: string;
  linkClassName?: string;
  newTabLabel?: string;
}) {
  return (
    <span className={className}>
      {prefix}
      {" · "}
      <CcbLink className={linkClassName} newTabLabel={newTabLabel} />
    </span>
  );
}
