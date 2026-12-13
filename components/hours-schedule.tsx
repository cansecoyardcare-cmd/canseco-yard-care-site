import type { ReactNode } from "react";
import { HOURS } from "@/lib/site";

type HoursCopy = {
  heading: string;
  days: string;
  closedDay: string;
  closed: string;
};

export function HoursSchedule({
  copy,
  className = "",
  titleClassName = "text-xs font-semibold uppercase tracking-[0.14em] text-forest-800",
}: {
  copy: HoursCopy;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div className={className}>
      <div className={titleClassName}>{copy.heading}</div>
      <dl className="mt-2.5 grid w-max max-w-full grid-cols-[max-content_max-content] items-baseline gap-x-4 gap-y-1.5 text-sm">
        <dt className="text-slate-600">{copy.days}</dt>
        <dd className="font-semibold tabular-nums text-slate-900">{HOURS.timeDisplay}</dd>
        <dt className="text-slate-600">{copy.closedDay}</dt>
        <dd className="font-semibold text-slate-900">{copy.closed}</dd>
      </dl>
    </div>
  );
}

export function HeroContactCard({
  title,
  children,
  hours,
}: {
  title: string;
  children: ReactNode;
  hours: ReactNode;
}) {
  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-gold-500 bg-white text-ink shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-stretch">
        <div className="min-w-0 flex-1 p-4 text-sm sm:p-5">
          <div className="font-semibold text-slate-900">{title}</div>
          <div className="mt-1.5 leading-relaxed text-slate-600">{children}</div>
        </div>
        <div className="flex items-center border-t border-slate-200 p-4 sm:border-l sm:border-t-0 sm:px-5 sm:py-5">
          {hours}
        </div>
      </div>
    </div>
  );
}
