"use client";

import { ArrowRight, Phone } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { BRAND, HOURS, JOBBER } from "@/lib/site";
import { Button } from "@/components/ui";

export function QuotePanel({
  title = "Request a quote",
  body,
  placement,
}: {
  title?: string;
  body: string;
  placement: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-extrabold tracking-tight text-slate-900">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        <span className="font-semibold">Hours: </span>
        {HOURS.daysLabel}, {HOURS.timeLabel}. {HOURS.sunday}
      </p>
      <div className="mt-5 flex flex-col gap-2">
        <Button
          as="a"
          href="/#contact"
          className="w-full"
          onClick={() => trackEvent("work_request_click", placement)}
        >
          Request a quote <ArrowRight className="h-4 w-4" />
        </Button>
        <Button
          as="a"
          href={JOBBER.workRequestUrl}
          variant="outline"
          className="w-full"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("work_request_click", `${placement}-direct`)}
        >
          Open the request form
          <span className="sr-only"> (opens in a new tab)</span>
        </Button>
        <Button
          as="a"
          href={BRAND.phoneHref}
          variant="outline"
          className="w-full"
          onClick={() => trackEvent("phone_click", placement)}
        >
          <Phone className="h-4 w-4" /> Call / Text
        </Button>
      </div>
    </div>
  );
}
