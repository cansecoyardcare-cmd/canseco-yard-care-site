import { CCB } from "@/lib/site";
import { cn } from "@/components/ui";

export function CcbLink({
  className = "",
  newTabLabel = " (opens in a new tab)",
}: {
  className?: string;
  newTabLabel?: string;
}) {
  return (
    <a
      href={CCB.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "font-semibold text-slate-900 underline decoration-slate-300 underline-offset-2 hover:decoration-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300",
        className,
      )}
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
