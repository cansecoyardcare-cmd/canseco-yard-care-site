"use client";

import { useMemo } from "react";
import Link from "next/link";
import { LicenseTrust } from "@/components/ccb-link";
import { trackEvent } from "@/lib/analytics";
import { BRAND, HOURS, JOBBER, LICENSE_TRUST, getNavLinks } from "@/lib/site";
import { Logo } from "@/components/ui";
import { SocialLinks } from "@/components/social-links";

export function SiteFooter() {
  const links = useMemo(() => getNavLinks(), []);

  return (
    <footer className="bg-forest-950 text-cream">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <div className="text-sm font-extrabold">{BRAND.name}</div>
              <div className="mt-1 text-sm text-cream">{BRAND.serviceArea}</div>
              <div className="mt-1 text-sm text-cream">
                {HOURS.summary}. {HOURS.sunday}
              </div>
              <div className="mt-2 text-sm text-cream">
                <LicenseTrust prefix={LICENSE_TRUST.en} tone="light" />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-sm font-medium text-cream hover:text-gold-500"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <SocialLinks className="flex flex-wrap gap-x-4" tone="light" />
            <p className="text-sm text-cream">
              Existing clients:{" "}
              <a
                className="inline-flex min-h-11 items-center font-semibold text-gold-500 underline decoration-gold-500/60 underline-offset-2 hover:text-gold-100"
                href={JOBBER.clientHubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("client_hub_click", "footer")}
              >
                Client Hub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
        <div className="mt-6 text-xs text-cream">
          © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
