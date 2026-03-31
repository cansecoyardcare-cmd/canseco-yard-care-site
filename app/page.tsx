"use client";
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, CheckCircle2, Leaf, Shovel, Hammer, Calendar, Star, ArrowRight } from "lucide-react";

// ✅ EDIT THESE (your real info)
const BRAND = {
  name: "Canseco Yard Care LLC",
  tagline: "Yard Maintenance • Yard Construction • Reliable Local Service",
  phoneDisplay: "(503) 953-4276",
  phoneHref: "tel:+15039534276",
  email: "info@cansecoyardcare.com",
  serviceArea: "Portland Metro & surrounding cities",
  primaryCity: "Woodburn, OR",
};

const SERVICES = [
  {
    title: "Yard Maintenance",
    Icon: Leaf,
    bullets: [
      "Weekly / bi-weekly mowing & edging",
      "Hedge & shrub trimming",
      "Seasonal cleanups",
      "Leaf removal & haul-away",
    ],
  },
  {
    title: "Garden & Landscape Care",
    Icon: Shovel,
    bullets: [
      "Weeding & bed maintenance",
      "Mulch refresh & top dressing",
      "Planting & removals",
      "Low-maintenance landscape upgrades",
    ],
  },
  {
    title: "Yard Construction",
    Icon: Hammer,
    bullets: [
      "Fences & gates",
      "Paver walkways & patios",
      "Retaining walls (small–medium)",
      "Sod / Turf installation",
    ],
  },
];

const REVIEWS = [
  {
    name: "Local Homeowner",
    quote:
      "They showed up on time, communicated clearly, and left everything looking sharp. Highly recommend.",
  },
  {
    name: "Property Manager",
    quote:
      "Reliable maintenance and great attention to detail. Easy to work with and consistent results.",
  },
  {
    name: "Repeat Client",
    quote:
      "From cleanup to a new walkway, the work was solid and the yard looks amazing.",
  },
];

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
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
    <div
      className={cn(
        "rounded-2xl border border-slate-200 bg-white shadow-sm",
        "transition hover:shadow-md",
        className
      )}
    >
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
}: {
  as?: "button" | "a";
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "solid" | "outline";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-emerald-300";
  const styles =
    variant === "solid"
      ? "bg-emerald-600 text-white hover:bg-emerald-700"
      : "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50";

  if (as === "a") {
    return (
      <a href={href} className={cn(base, styles)}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={cn(base, styles)}>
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
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {desc ? (
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
          {desc}
        </p>
      ) : null}
    </div>
  );
}

export default function CansecoYardCareSite() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    service: "Maintenance",
    message: "",
  })
  
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function submitQuote() {
    setStatus("sending");
    setErrorMsg("");
  
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
  
      const raw = await res.text(); // read as text first (works for JSON or HTML)
  
      let json: any = null;
      try {
        json = JSON.parse(raw);
      } catch {
        // not JSON (likely an HTML error page)
      }
  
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
    } catch (e: any) {
      setStatus("error");
      setErrorMsg(e?.message ?? "Network error. Please try again.");
    }
  };

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`Quote request — ${BRAND.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nAddress/City: ${form.address}\nService Needed: ${form.service}\n\nDetails:\n${form.message}`
    );
    return `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  }, [form]);

  const nav = [
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Reviews", href: "#reviews" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Background accents */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10rem] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-emerald-200/50 blur-3xl" />
        <div className="absolute right-[-10rem] top-[20rem] h-[24rem] w-[24rem] rounded-full bg-sky-200/40 blur-3xl" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-3">
          <div className="flex items-center justify-center">
  <img
    src="/cyclogo.png"
    alt="Canseco Yard Care Logo"
    className="h-16 w-16 rounded-full object-cover shadow-sm"
  />
</div>
            <div className="leading-tight">
              <div className="text-sm font-extrabold tracking-tight sm:text-base">
                {BRAND.name}
              </div>
              <div className="text-xs text-slate-500">{BRAND.primaryCity}</div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-medium text-slate-700 hover:text-slate-900"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button as="a" href={BRAND.phoneHref} variant="outline">
              <Phone className="h-4 w-4" /> Call / Text
            </Button>
            <Button as="a" href="#contact">
              Get a Quote <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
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
                Portland Metro yard maintenance and yard construction you can rely on.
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
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-sm">
                    <div className="font-semibold">Fast contact</div>
                    <div className="text-slate-600">
                      Call / Text <a className="underline" href={BRAND.phoneHref}>{BRAND.phoneDisplay}</a> or
                      email <a className="underline" href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-sm font-semibold">
                      <Star className="h-4 w-4 text-amber-500" />
                      <span>5.0</span>
                      <span className="text-slate-500">(add your Google rating)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual mock */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="relative"
            >
              <Card className="overflow-hidden">
                <div className="grid gap-0 lg:grid-cols-1">
                  <div className="p-6">
                    <div className="text-sm font-semibold text-slate-700">
                      What we’re known for
                    </div>
                    <div className="mt-2 text-2xl font-extrabold tracking-tight">
                      Maintenance that stays ahead + builds that last
                    </div>
                    <div className="mt-4 grid gap-3">
                      {[
                        { icon: Leaf, title: "Clean edges & crisp lines", desc: "Mow, edge, blow, and detail." },
                        { icon: Shovel, title: "Beds & gardens", desc: "Weed control and clean beds." },
                        { icon: Hammer, title: "Hardscape installs", desc: "Walkways, fences, retaining walls." },
                      ].map((it) => (
                        <div key={it.title} className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                          <div className="grid h-10 w-10 place-items-center rounded-xl bg-white shadow-sm">
                            <it.icon className="h-5 w-5 text-emerald-700" />
                          </div>
                          <div>
                            <div className="text-sm font-bold">{it.title}</div>
                            <div className="text-sm text-slate-600">{it.desc}</div>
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

        {/* Services */}
        <section id="services" className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionTitle
              kicker="What we do"
              title="Maintenance + construction services"
              desc="Pick one service or bundle them together. We can maintain the yard and handle upgrades as needed."
            />

            <div className="grid gap-6 md:grid-cols-3">
              {SERVICES.map((s) => (
                <Card key={s.title} className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50">
                      <s.Icon className="h-6 w-6 text-emerald-700" />
                    </div>
                    <div className="text-lg font-extrabold">{s.title}</div>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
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

        {/* Projects / Gallery */}
        <section id="projects" className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionTitle
              kicker="Project types"
              title="Popular yard construction work"
              desc="Here are some recent projects completed for homeowners across the Portland Metro area."
            />

            <div className="grid gap-6 md:grid-cols-3">
              {[
                { title: "Pavers / walkway", note: "Walkways, patios, landing pads" },
                { title: "Fences", note: "Cedar fences, repairs, replacements" },
                { title: "Retaining walls", note: "Small–medium walls, leveling" },
                { title: "Maintenance lawn", note: "Mowing, edging, blowing, weeding" },
                { title: "Yard cleanups", note: "Seasonal cleanups & haul-away" },
                { title: "Garden refresh", note: "Mulch, plants, low-maintenance beds" },
              ].map((p) => (
                <Card key={p.title} className="overflow-hidden">
                  <div className="aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-50" />
                  <div className="p-5">
                    <div className="text-sm font-extrabold">{p.title}</div>
                    <div className="mt-1 text-sm text-slate-600">{p.note}</div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionTitle
              kicker="Social proof"
              title="Customers hire us because we’re consistent"
              desc="Replace these with real Google reviews when you’re ready."
            />

            <div className="grid gap-6 md:grid-cols-3">
              {REVIEWS.map((r) => (
                <Card key={r.name} className="p-6">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-amber-500" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">“{r.quote}”</p>
                  <div className="mt-4 text-sm font-semibold text-slate-900">— {r.name}</div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionTitle
              kicker="FAQ"
              title="Common questions"
              desc="Quick answers that help clients feel confident booking you."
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
                  a: "We serve the Portland Metro area and surrounding cities including Woodburn, Sherwood, Beaverton, and nearby communities.",
                },
                {
                  q: "How much do yard maintenance services cost?",
                  a: "Pricing depends on property size, service frequency, and the type of work needed. After a quick review of your property, we provide clear, upfront pricing with no surprises.",
                },
              ].map((item) => (
                <Card key={item.q} className="p-6">
                  <div className="text-sm font-extrabold">{item.q}</div>
                  <div className="mt-2 text-sm text-slate-600">{item.a}</div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionTitle
              kicker="Contact"
              title="Request a quote"
              desc="Fill this out and it will open an email with the details pre-filled."
            />

            <div className="grid gap-8 lg:grid-cols-2">
              <Card className="p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm">
                    <span className="font-semibold">Name</span>
                    <input
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Your name"
                    />
                  </label>
                  <label className="grid gap-2 text-sm">
                    <span className="font-semibold">Phone</span>
                    <input
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      placeholder="(503) ..."
                    />
                  </label>
                  <label className="grid gap-2 text-sm sm:col-span-2">
                    <span className="font-semibold">Email</span>
                    <input
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="you@example.com"
                    />
                  </label>
                  <label className="grid gap-2 text-sm sm:col-span-2">
                    <span className="font-semibold">Address / City</span>
                    <input
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                      value={form.address}
                      onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                      placeholder="Example: Sherwood, OR"
                    />
                  </label>
                  <label className="grid gap-2 text-sm sm:col-span-2">
                    <span className="font-semibold">Service needed</span>
                    <select
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                      value={form.service}
                      onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                    >
                      <option>Maintenance</option>
                      <option>Yard Cleanup</option>
                      <option>Garden Maintenance</option>
                      <option>Fence / Gate</option>
                      <option>Pavers / Walkway</option>
                      <option>Retaining Wall</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm sm:col-span-2">
                    <span className="font-semibold">Details</span>
                    <textarea
                      className="min-h-[120px] rounded-xl border border-slate-200 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Tell us what you want done (size, timeline, photos, access notes, etc.)"
                    />
                  </label>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button as="a" href="#contact">
                    Request a Quote <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button as="a" href={BRAND.phoneHref} variant="outline">
                    <Phone className="h-4 w-4" /> Call / Text
                  </Button>
                </div>

                <p className="mt-4 text-xs text-slate-500">
                  Tip: Add your Google Business link and real photos for the biggest boost in bookings.
                </p>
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
                      <span>{BRAND.serviceArea}</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="text-lg font-extrabold">Hours</div>
                  <div className="mt-3 text-sm text-slate-600">
                    Mon–Sat: 8:00am – 6:00pm<br />
                    Sunday: Closed
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="text-lg font-extrabold">Next steps</div>
                  <ol className="mt-3 space-y-2 text-sm text-slate-700">
                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
                      Share your address + what you want done
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
                      We schedule a walkthrough (if needed)
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
                      You receive a written estimate + timeline
                    </li>
                  </ol>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
  <img
    src="/cyclogo.png"
    alt="Canseco Yard Care Logo"
    className="h-16 w-16 rounded-full object-cover"
  />
  <div>
    <div className="text-sm font-extrabold">{BRAND.name}</div>
    <div className="mt-1 text-sm text-slate-600">{BRAND.serviceArea}</div>
  </div>
</div>
            <div className="flex flex-wrap gap-3">
              {nav.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="text-sm font-medium text-slate-700 hover:text-slate-900"
                >
                  {n.label}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-6 text-xs text-slate-500">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
