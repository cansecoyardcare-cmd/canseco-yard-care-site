"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { BRAND, JOBBER, getNavLinks, type NavLink } from "@/lib/site";
import { Button, Logo } from "@/components/ui";

const FOCUSABLE = "a[href], button:not([disabled]), input, select, textarea";

function isCurrent(href: string, pathname: string) {
  if (href === "/services") return pathname === "/services" || pathname.startsWith("/services/");
  if (href === "/areas") return pathname === "/areas" || pathname.startsWith("/areas/");
  return false;
}

function isSpanishPath(pathname: string) {
  return pathname === "/es" || pathname.startsWith("/es/");
}

function LanguageLink({
  pathname,
  className,
  onNavigate,
}: {
  pathname: string;
  className: string;
  onNavigate?: () => void;
}) {
  const spanish = isSpanishPath(pathname);

  return (
    <Link
      href={spanish ? "/" : "/es"}
      hrefLang={spanish ? "en" : "es"}
      lang={spanish ? "en" : "es"}
      className={className}
      onClick={onNavigate}
    >
      {spanish ? "English" : "Español"}
    </Link>
  );
}

function NavAnchors({
  links,
  pathname,
  className,
  onNavigate,
}: {
  links: NavLink[];
  pathname: string;
  className: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      {links.map((link) => {
        const current = isCurrent(link.href, pathname);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={className}
            aria-current={current ? "page" : undefined}
            onClick={onNavigate}
          >
            {link.label}
          </Link>
        );
      })}
    </>
  );
}

function MobileMenu({
  links,
  pathname,
  onClose,
}: {
  links: NavLink[];
  pathname: string;
  onClose: (restoreFocus: boolean) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>(FOCUSABLE);
    focusable?.[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose(true);
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      <div className="absolute inset-0 bg-slate-900/50" onClick={() => onClose(true)} />
      <div
        ref={panelRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-menu-title"
        className="absolute inset-y-0 right-0 flex w-[min(100%,22rem)] flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
          <p id="mobile-menu-title" className="text-sm font-extrabold text-slate-900">
            {BRAND.name}
          </p>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
            aria-label="Close menu"
            onClick={() => onClose(true)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-col gap-1 overflow-y-auto px-3 py-3">
          <NavAnchors
            links={links}
            pathname={pathname}
            onNavigate={() => onClose(false)}
            className="flex min-h-12 items-center rounded-xl px-3 text-base font-semibold text-slate-800 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 aria-[current=page]:bg-gold-100 aria-[current=page]:text-forest-950"
          />
          <div className="mt-2 border-t border-slate-200 pt-2">
            <LanguageLink
              pathname={pathname}
              onNavigate={() => onClose(false)}
              className="flex min-h-12 items-center rounded-xl px-3 text-base font-semibold text-slate-800 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
            />
          </div>
        </nav>
        <div className="grid gap-2 border-t border-slate-200 p-4">
          <Button
            as="a"
            href={BRAND.phoneHref}
            variant="outline"
            className="w-full"
            onClick={() => {
              trackEvent("phone_click", "mobile-menu");
              onClose(false);
            }}
          >
            <Phone className="h-4 w-4" /> Call / Text
          </Button>
          <Button
            as="a"
            href={JOBBER.clientHubUrl}
            variant="outline"
            className="w-full"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent("client_hub_click", "mobile-menu");
              onClose(false);
            }}
          >
            Client Hub
            <span className="sr-only"> (opens in a new tab)</span>
          </Button>
          <Button
            as="a"
            href="/#contact"
            className="w-full"
            onClick={() => {
              trackEvent("work_request_click", "mobile-menu");
              onClose(false);
            }}
          >
            Get a Quote <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const links = useMemo(() => getNavLinks(), []);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback((restoreFocus = true) => {
    if (restoreFocus) menuButtonRef.current?.focus();
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (media.matches) closeMenu(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [menuOpen, closeMenu]);

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-gold-600/40 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex min-w-0 flex-1 items-center gap-3 lg:flex-none">
          <Logo priority className="shadow-sm" />
          <div className="min-w-0 leading-tight">
            <div className="truncate text-sm font-extrabold tracking-tight text-forest-950">{BRAND.name}</div>
            <div className="truncate text-xs text-slate-500">{BRAND.primaryCity}</div>
          </div>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-4 lg:flex" aria-label="Primary">
          <NavAnchors
            links={links}
            pathname={pathname}
            className="whitespace-nowrap text-sm font-medium text-slate-700 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 aria-[current=page]:text-forest-800"
          />
          <LanguageLink
            pathname={pathname}
            className="whitespace-nowrap text-sm font-semibold text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
          />
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageLink
            pathname={pathname}
            className="inline-flex h-11 items-center whitespace-nowrap rounded-xl px-1.5 text-sm font-semibold text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 lg:hidden"
          />
          <a
            href={BRAND.phoneHref}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 lg:hidden"
            aria-label={`Call or text ${BRAND.phoneDisplay}`}
            onClick={() => trackEvent("phone_click", "header")}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <div className="hidden items-center gap-2 lg:flex">
            <Button
              as="a"
              href={BRAND.phoneHref}
              variant="outline"
              onClick={() => trackEvent("phone_click", "header")}
            >
              <Phone className="h-4 w-4" /> Call / Text
            </Button>
            <Button
              as="a"
              href={JOBBER.clientHubUrl}
              variant="outline"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("client_hub_click", "header")}
            >
              Client Hub
              <span className="sr-only"> (opens in a new tab)</span>
            </Button>
            <Button
              as="a"
              href="/#contact"
              onClick={() => trackEvent("work_request_click", "header")}
            >
              Get a Quote <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-haspopup="dialog"
            onClick={() => (menuOpen ? closeMenu(true) : setMenuOpen(true))}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
    {menuOpen ? <MobileMenu links={links} pathname={pathname} onClose={closeMenu} /> : null}
    </>
  );
}
