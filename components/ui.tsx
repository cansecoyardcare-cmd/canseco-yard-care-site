import Image from "next/image";
import type { ReactNode } from "react";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Badge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-left text-xs font-medium leading-5 text-slate-700 shadow-sm",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Card({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("rounded-2xl border border-slate-200 bg-white shadow-sm", className)}>
      {children}
    </div>
  );
}

export function Button({
  as = "button",
  href,
  onClick,
  children,
  variant = "solid",
  className = "",
  type = "button",
  disabled = false,
  target,
  rel,
}: {
  as?: "button" | "a";
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "solid" | "outline";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  target?: string;
  rel?: string;
}) {
  const base =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 disabled:cursor-not-allowed disabled:opacity-60";
  const styles =
    variant === "solid"
      ? "bg-emerald-600 text-white hover:bg-emerald-700"
      : "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50";

  if (as === "a") {
    return (
      <a href={href} onClick={onClick} target={target} rel={rel} className={cn(base, styles, className)}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cn(base, styles, className)}>
      {children}
    </button>
  );
}

export function SectionTitle({
  kicker,
  title,
  desc,
}: {
  kicker?: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      {kicker ? (
        <div className="mb-3 flex justify-center">
          <Badge>{kicker}</Badge>
        </div>
      ) : null}
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      {desc ? <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">{desc}</p> : null}
    </div>
  );
}

export function Logo({ priority = false, className = "" }: { priority?: boolean; className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt=""
      width={256}
      height={256}
      sizes="(max-width: 640px) 48px, 64px"
      priority={priority}
      className={cn("h-12 w-12 shrink-0 rounded-full object-cover sm:h-16 sm:w-16", className)}
    />
  );
}
