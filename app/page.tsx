"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Leaf,
  Shovel,
  Hammer,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import {
  BRAND,
  HOURS,
  JOBBER,
  SERVICE_CITIES,
  SERVICES,
  formatCityList,
  getNavLinks,
  type NavLink,
} from "@/lib/site";

const SERVICE_ICONS = {
  "Yard Maintenance": Leaf,
  "Garden & Landscape Care": Shovel,
  "Yard Construction": Hammer,
} as const;

const PROJECTS = [
  { title: "Pavers / walkway", note: "Walkways, patios, landing pads" },
  { title: "Fences", note: "Cedar fences, repairs, replacements" },
  { title: "Decks", note: "Deck construction" },
  { title: "Retaining walls", note: "Small–medium walls, leveling" },
  { title: "Maintenance lawn", note: "Mowing, edging, blowing, weeding" },
  { title: "Yard cleanups", note: "Seasonal cleanups & haul-away" },
  { title: "Garden refresh", note: "Mulch, plants, low-maintenance beds" },
];

const FOCUSABLE = "a[href], button:not([disabled]), input, select, textarea";

type QuoteResponse = {
  ok?: boolean;
  error?: string;
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function parseQuoteResponse(raw: string): QuoteResponse | null {
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return null;
    const record = value as Record<string, unknown>;
    return {
      ok: typeof record.ok === "boolean" ? record.ok : undefined,
      error: typeof record.error === "string" ? record.error : undefined,
    };
  } catch {
    return null;
  }
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm">
      {children}
    </span>
  );
}

function Card({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("rounded-2xl border border-slate-200 bg-white shadow-sm", className)}>
      {children}
    </div>
  );
}

function Button({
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
  children: React.ReactNode;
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

function SectionTitle({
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

function Logo({ priority = false, className = "" }: { priority?: boolean; className?: string }) {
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

function NavAnchors({
  links,
  className,
  onNavigate,
}: {
  links: NavLink[];
  className: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className={className}
          onClick={onNavigate}
          {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {link.label}
        </a>
      ))}
    </>
  );
}

function MobileMenu({
  links,
  onClose,
}: {
  links: NavLink[];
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            aria-label="Close menu"
            onClick={() => onClose(true)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-col gap-1 overflow-y-auto px-3 py-3">
          <NavAnchors
            links={links}
            onNavigate={() => onClose(false)}
            className="flex min-h-12 items-center rounded-xl px-3 text-base font-semibold text-slate-800 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          />
        </nav>
        <div className="grid gap-2 border-t border-slate-200 p-4">
          <Button as="a" href={BRAND.phoneHref} variant="outline" className="w-full" onClick={() => onClose(false)}>
            <Phone className="h-4 w-4" /> Call / Text
          </Button>
          <Button as="a" href="#contact" className="w-full" onClick={() => onClose(false)}>
            Get a Quote <ArrowRight className="h-4 w-4" />
          </Button>
          {JOBBER.workRequestUrl ? (
            <Button
              as="a"
              href={JOBBER.workRequestUrl}
              variant="outline"
              className="w-full"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onClose(false)}
            >
              Request work online
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function CansecoYardCareSite() {
  const links = useMemo(() => getNavLinks(), []);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    service: "Maintenance",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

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

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`Quote request — ${BRAND.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nAddress/City: ${form.address}\nService Needed: ${form.service}\n\nDetails:\n${form.message}`
    );
    return `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  }, [form]);

  async function submitQuote(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      service: form.service.trim(),
      message: form.message.trim(),
    };

    if (!payload.name || !payload.phone || !payload.address || !payload.service || !payload.message) {
      setStatus("error");
      setErrorMsg("Please fill out all required fields.");
      return;
    }

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const raw = await res.text();
      const json = parseQuoteResponse(raw);

      if (!res.ok) {
        const serverMsg =
          json?.error ||
          (raw?.slice?.(0, 120) ? `Server returned: ${raw.slice(0, 120)}...` : "") ||
          `Request failed (${res.status})`;
        setStatus("error");
        setErrorMsg(serverMsg);
        return;
      }

      if (!json?.ok) {
        setStatus("error");
        setErrorMsg(json?.error ?? "Something went wrong.");
        return;
      }

      setStatus("sent");
      setForm({
        name: "",
        phone: "",
        email: "",
        address: "",
        service: "Maintenance",
        message: "",
      });
    } catch (error: unknown) {
      setStatus("error");
      setErrorMsg(error instanceof Error ? error.message : "Network error. Please try again.");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-200";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10rem] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-emerald-200/50 blur-3xl" />
        <div className="absolute right-[-10rem] top-[20rem] h-[24rem] w-[24rem] rounded-full bg-sky-200/40 blur-3xl" />
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
          <a href="#top" className="flex min-w-0 flex-1 items-center gap-3 lg:flex-none">
            <Logo priority className="shadow-sm" />
            <div className="min-w-0 leading-tight">
              <div className="truncate text-sm font-extrabold tracking-tight">{BRAND.name}</div>
              <div className="truncate text-xs text-slate-500">{BRAND.primaryCity}</div>
            </div>
          </a>

          <nav className="hidden min-w-0 flex-1 items-center justify-center gap-4 lg:flex" aria-label="Primary">
            <NavAnchors
              links={links}
              className="whitespace-nowrap text-sm font-medium text-slate-700 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            />
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={BRAND.phoneHref}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 lg:hidden"
              aria-label={`Call or text ${BRAND.phoneDisplay}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <div className="hidden items-center gap-2 lg:flex">
              <Button as="a" href={BRAND.phoneHref} variant="outline">
                <Phone className="h-4 w-4" /> Call / Text
              </Button>
              <Button as="a" href="#contact">
                Get a Quote <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 lg:hidden"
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

      {menuOpen ? (
        <MobileMenu links={links} onClose={closeMenu} />
      ) : null}

      <main id="top">
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge>Licensed Bonded Insured</Badge>
                <Badge>Free estimates</Badge>
                <Badge>{BRAND.serviceArea}</Badge>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl"
              >
                Yard maintenance and construction for Woodburn, Portland, and nearby Oregon cities.
              </motion.h1>

              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Maintenance routes, cleanups, fences, decks, pavers, and more. Free estimates.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button as="a" href="#contact">
                  Request a Quote <ArrowRight className="h-4 w-4" />
                </Button>
                <Button as="a" href={BRAND.phoneHref} variant="outline">
                  <Phone className="h-4 w-4" /> Call / Text
                </Button>
              </div>

              <div className="mt-7 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Transparent pricing
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Reliable scheduling
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Clean finish & haul-away
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Maintenance + construction
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="text-sm">
                    <div className="font-semibold">Fast contact</div>
                    <div className="mt-1 text-slate-600">
                      Call / Text{" "}
                      <a className="font-medium text-slate-900 underline" href={BRAND.phoneHref}>
                        {BRAND.phoneDisplay}
                      </a>{" "}
                      or email{" "}
                      <a className="font-medium text-slate-900 underline" href={`mailto:${BRAND.email}`}>
                        {BRAND.email}
                      </a>
                    </div>
                  </div>
                  <div className="text-sm sm:text-right">
                    <div className="font-semibold">Hours</div>
                    <div className="mt-1 text-slate-600">{HOURS.summary}</div>
                    <div className="text-slate-500">{HOURS.sunday}</div>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="relative"
            >
              <Card className="overflow-hidden">
                <div className="p-6">
                  <div className="text-sm font-semibold text-slate-700">What we’re known for</div>
                  <div className="mt-2 text-2xl font-extrabold tracking-tight">
                    Maintenance that stays ahead + builds that last
                  </div>
                  <div className="mt-4 grid gap-3">
                    {[
                      { icon: Leaf, title: "Clean edges & crisp lines", desc: "Mow, edge, blow, and detail." },
                      { icon: Shovel, title: "Beds & gardens", desc: "Weed control and clean beds." },
                      { icon: Hammer, title: "Hardscape installs", desc: "Walkways, decks, fences, retaining walls." },
                    ].map((item) => (
                      <div key={item.title} className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white shadow-sm">
                          <item.icon className="h-5 w-5 text-emerald-700" />
                        </div>
                        <div>
                          <div className="text-sm font-bold">{item.title}</div>
                          <div className="text-sm text-slate-600">{item.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                    <Button as="a" href="#services">
                      View Services <ArrowRight className="h-4 w-4" />
                    </Button>
                    <Button as="a" href="#projects" variant="outline">
                      See Project Types
                    </Button>
                  </div>
                </div>
              </Card>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Card className="p-5">
                  <div className="text-sm font-semibold text-slate-700">Typical maintenance</div>
                  <div className="mt-2 text-sm text-slate-600">Weekly or bi-weekly routes</div>
                  <div className="mt-4 flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Lawn care + detail work
                  </div>
                </Card>
                <Card className="p-5">
                  <div className="text-sm font-semibold text-slate-700">Project work</div>
                  <div className="mt-2 text-sm text-slate-600">Built right the first time</div>
                  <div className="mt-4 flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Clear scope & timeline
                  </div>
                </Card>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="services" className="scroll-mt-24 border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionTitle
              kicker="What we do"
              title="Maintenance + construction services"
              desc="Pick one service or bundle them together. We can maintain the yard and handle upgrades as needed."
            />

            <div className="grid gap-6 md:grid-cols-3">
              {SERVICES.map((service) => {
                const Icon = SERVICE_ICONS[service.title];
                return (
                  <Card key={service.title} className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-50">
                        <Icon className="h-6 w-6 text-emerald-700" />
                      </div>
                      <div className="text-lg font-extrabold">{service.title}</div>
                    </div>
                    <ul className="mt-4 space-y-2 text-sm text-slate-700">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                );
              })}
            </div>

            <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="text-lg font-extrabold">Need help choosing?</div>
                  <div className="mt-1 text-sm text-slate-600">
                    Tell us what you want done and we’ll recommend the best approach.
                  </div>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button as="a" href={BRAND.phoneHref} variant="outline">
                    <Phone className="h-4 w-4" /> Call / Text
                  </Button>
                  <Button as="a" href="#contact">
                    Request a Quote <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionTitle
              kicker="Project types"
              title="Popular yard construction work"
              desc="Fences, decks, pavers, retaining walls, and maintenance for homes in Woodburn, Portland, and surrounding Oregon cities."
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((project) => (
                <Card key={project.title} className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-50">
                      <Hammer className="h-5 w-5 text-emerald-700" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold">{project.title}</div>
                      <div className="mt-1 text-sm text-slate-600">{project.note}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="areas" className="scroll-mt-24 border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionTitle
              kicker="Service area"
              title="Areas we serve"
              desc="Canseco Yard Care LLC is based in Woodburn, Oregon and serves Portland and these surrounding cities."
            />
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {SERVICE_CITIES.map((city) => (
                <li
                  key={city}
                  className="flex min-h-12 items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center text-sm font-semibold text-slate-800"
                >
                  {city}, OR
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq" className="scroll-mt-24 border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionTitle
              kicker="FAQ"
              title="Common questions"
              desc="Quick answers before you request an estimate."
            />

            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  q: "Do you offer weekly and bi-weekly maintenance?",
                  a: "Yes. We offer weekly and bi-weekly maintenance routes depending on your property size and season. We’ll recommend the best schedule to keep your yard looking clean and consistent year-round.",
                },
                {
                  q: "Do you provide free estimates?",
                  a: "Yes. We offer free estimates for maintenance and project work. We can schedule a walkthrough if needed or review photos you send us.",
                },
                {
                  q: "Are you licensed and insured?",
                  a: "Yes, we are fully licensed and insured for residential yard maintenance and small construction projects.",
                },
                {
                  q: "Do you haul away debris and green waste?",
                  a: "Yes. All green waste and job debris can be hauled away and included in your estimate.",
                },
                {
                  q: "What areas do you service?",
                  a: `We are based in Woodburn, Oregon and serve ${formatCityList(SERVICE_CITIES)}.`,
                },
                {
                  q: "How much do yard maintenance services cost?",
                  a: "Pricing depends on property size, service frequency, and the type of work needed. After a quick review of your property, we provide clear, upfront pricing with no surprises.",
                },
              ].map((item) => (
                <Card key={item.q} className="p-6">
                  <div className="text-sm font-extrabold">{item.q}</div>
                  <div className="mt-2 text-sm leading-relaxed text-slate-600">{item.a}</div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionTitle
              kicker="Contact"
              title="Request a quote"
              desc="Send the details and we’ll follow up by phone or email. You can also open a pre-filled email."
            />

            {/* Jobber Work Request embed mounts in #jobber-work-request when the owner sends it. */}
            <div id="jobber-work-request">
              {JOBBER.workRequestUrl ? (
                <div className="mb-8 flex justify-center">
                  <Button
                    as="a"
                    href={JOBBER.workRequestUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Request work online <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              ) : null}
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <Card className="p-6">
                <form className="grid gap-4" onSubmit={submitQuote}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm">
                      <span className="font-semibold">Name</span>
                      <input
                        className={inputClass}
                        value={form.name}
                        onChange={(e) => setForm((current) => ({ ...current, name: e.target.value }))}
                        placeholder="Your name"
                        autoComplete="name"
                        required
                      />
                    </label>
                    <label className="grid gap-2 text-sm">
                      <span className="font-semibold">Phone</span>
                      <input
                        className={inputClass}
                        value={form.phone}
                        onChange={(e) => setForm((current) => ({ ...current, phone: e.target.value }))}
                        placeholder="(503) ..."
                        autoComplete="tel"
                        inputMode="tel"
                        type="tel"
                        required
                      />
                    </label>
                    <label className="grid gap-2 text-sm sm:col-span-2">
                      <span className="font-semibold">Email</span>
                      <input
                        className={inputClass}
                        value={form.email}
                        onChange={(e) => setForm((current) => ({ ...current, email: e.target.value }))}
                        placeholder="you@example.com"
                        autoComplete="email"
                        type="email"
                      />
                    </label>
                    <label className="grid gap-2 text-sm sm:col-span-2">
                      <span className="font-semibold">Address / City</span>
                      <input
                        className={inputClass}
                        value={form.address}
                        onChange={(e) => setForm((current) => ({ ...current, address: e.target.value }))}
                        placeholder="Example: Sherwood, OR"
                        autoComplete="street-address"
                        required
                      />
                    </label>
                    <label className="grid gap-2 text-sm sm:col-span-2">
                      <span className="font-semibold">Service needed</span>
                      <select
                        className={inputClass}
                        value={form.service}
                        onChange={(e) => setForm((current) => ({ ...current, service: e.target.value }))}
                        required
                      >
                        <option>Maintenance</option>
                        <option>Yard Cleanup</option>
                        <option>Garden Maintenance</option>
                        <option>Fence / Gate</option>
                        <option>Decks</option>
                        <option>Pavers / Walkway</option>
                        <option>Retaining Wall</option>
                        <option>Other</option>
                      </select>
                    </label>
                    <label className="grid gap-2 text-sm sm:col-span-2">
                      <span className="font-semibold">Details</span>
                      <textarea
                        className={cn(inputClass, "min-h-[120px]")}
                        value={form.message}
                        onChange={(e) => setForm((current) => ({ ...current, message: e.target.value }))}
                        placeholder="Tell us what you want done (size, timeline, photos, access notes, etc.)"
                        required
                      />
                    </label>
                  </div>

                  <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                    <Button type="submit" disabled={status === "sending"}>
                      {status === "sending" ? "Sending..." : "Request a Quote"}
                      {status === "sending" ? null : <ArrowRight className="h-4 w-4" />}
                    </Button>
                    <Button as="a" href={BRAND.phoneHref} variant="outline">
                      <Phone className="h-4 w-4" /> Call / Text
                    </Button>
                  </div>

                  <p className="text-sm text-slate-600">
                    <a className="font-semibold text-emerald-700 underline" href={mailto}>
                      Email this request instead
                    </a>
                  </p>

                  {status === "sent" ? (
                    <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                      Request sent. We’ll follow up by phone or email.
                    </p>
                  ) : null}
                  {status === "error" ? (
                    <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                      {errorMsg}
                    </p>
                  ) : null}
                </form>
              </Card>

              <div className="grid gap-6">
                <Card className="p-6">
                  <div className="text-lg font-extrabold">Contact info</div>
                  <div className="mt-4 grid gap-3 text-sm text-slate-700">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-emerald-700" />
                      <a className="underline" href={BRAND.phoneHref}>
                        {BRAND.phoneDisplay}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-emerald-700" />
                      <a className="underline" href={`mailto:${BRAND.email}`}>
                        {BRAND.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-emerald-700" />
                      <span>Based in {BRAND.primaryCity}. Serving Portland and surrounding Oregon cities.</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="text-lg font-extrabold">Hours</div>
                  <div className="mt-3 text-sm text-slate-600">
                    <div>
                      {HOURS.daysLabel}: {HOURS.timeLabel}
                    </div>
                    <div>{HOURS.sunday}</div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="text-lg font-extrabold">Next steps</div>
                  <ol className="mt-3 space-y-2 text-sm text-slate-700">
                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      Share your address and what you want done
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      We schedule a walkthrough (if needed)
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      You receive a written estimate and timeline
                    </li>
                  </ol>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Logo />
              <div>
                <div className="text-sm font-extrabold">{BRAND.name}</div>
                <div className="mt-1 text-sm text-slate-600">{BRAND.serviceArea}</div>
                <div className="mt-1 text-sm text-slate-600">{HOURS.summary}</div>
              </div>
            </div>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2">
              <NavAnchors
                links={links}
                className="inline-flex min-h-11 items-center text-sm font-medium text-slate-700 hover:text-slate-900"
              />
            </nav>
          </div>
          <div className="mt-6 text-xs text-slate-500">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
