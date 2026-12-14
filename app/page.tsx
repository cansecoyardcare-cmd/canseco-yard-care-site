"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Hammer, Leaf, Mail, MapPin, Phone, Shovel } from "lucide-react";
import { BalancedGrid, PILL_WIDTHS, PROJECT_LEAD_WIDTHS, PROJECT_TAIL_WIDTHS } from "@/components/balanced-grid";
import { CcbLink } from "@/components/ccb-link";
import { HeroContactCard, HoursSchedule } from "@/components/hours-schedule";
import JobberWorkRequest from "@/components/jobber-work-request";
import { SocialLinks } from "@/components/social-links";
import { PhotoBand } from "@/components/photo-band";
import { Badge, Button, Card, SectionTitle } from "@/components/ui";
import { STOCK } from "@/lib/stock-images";
import { trackEvent } from "@/lib/analytics";
import { cityPageHref } from "@/lib/routes";
import {
  ALL_SERVICE_CITIES,
  BRAND,
  HOURS,
  JOBBER,
  LICENSE_TRUST,
  SERVICES,
  formatCityList,
} from "@/lib/site";

const SERVICE_ICONS = {
  "Yard Maintenance": Leaf,
  "Garden & Landscape Care": Shovel,
  "Yard Construction": Hammer,
} as const;

const SERVICE_HREFS = {
  "Yard Maintenance": "/services/yard-maintenance",
  "Garden & Landscape Care": "/services/garden-maintenance",
  "Yard Construction": "/services#construction",
} as const;

const PROJECTS = [
  { title: "Pavers / walkway", note: "Walkways, patios, landing pads", href: "/services/pavers-and-walkways" },
  { title: "Fences", note: "Cedar fences, repairs, replacements", href: "/services/fences-and-gates" },
  { title: "Decks", note: "Deck construction", href: "/services/decks" },
  { title: "Retaining walls", note: "Small–medium walls, leveling", href: "/services/retaining-walls" },
  { title: "Maintenance lawn", note: "Mowing, edging, blowing, weeding", href: "/services/yard-maintenance" },
  { title: "Yard cleanups", note: "Seasonal cleanups & haul-away", href: "/services/yard-cleanup" },
  { title: "Garden refresh", note: "Mulch, plants, low-maintenance beds", href: "/services/garden-maintenance" },
];

const PILL =
  "flex h-full min-h-12 w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center text-sm font-semibold text-slate-800 hover:border-gold-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700";

export default function CansecoYardCareSite() {
  return (
    <main id="top">
      <PhotoBand image={STOCK.heroYard} priority>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge className="whitespace-nowrap">{LICENSE_TRUST.en}</Badge>
              <CcbLink variant="chip" />
              <Badge className="whitespace-nowrap">Free estimates</Badge>
              <Badge>{BRAND.serviceArea}</Badge>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl font-extrabold tracking-tight text-cream sm:text-5xl"
            >
              Yard maintenance and construction for Woodburn, Portland, and nearby Oregon cities.
            </motion.h1>

            <p className="mt-4 text-base leading-relaxed text-cream sm:text-lg">
              Maintenance routes, cleanups, fences, decks, pavers, and more. Free estimates.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href="#contact" variant="gold" onClick={() => trackEvent("work_request_click", "hero")}>
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Button>
              <Button as="a" href={BRAND.phoneHref} variant="outline" onClick={() => trackEvent("phone_click", "hero")}>
                <Phone className="h-4 w-4" /> Call / Text
              </Button>
            </div>

            <div className="mt-7 grid gap-3 text-sm text-cream sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-gold-500" /> Transparent pricing
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-gold-500" /> Reliable scheduling
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-gold-500" /> Clean finish & haul-away
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-gold-500" /> Maintenance + construction
              </div>
            </div>

            <HeroContactCard
              title="Fast contact"
              hours={<HoursSchedule copy={HOURS.display.en} />}
            >
              Call / Text{" "}
              <a
                className="whitespace-nowrap font-medium text-slate-900 underline"
                href={BRAND.phoneHref}
                onClick={() => trackEvent("phone_click", "hero-fast-contact")}
              >
                {BRAND.phoneDisplay}
              </a>{" "}
              or email{" "}
              <a className="whitespace-nowrap font-medium text-slate-900 underline" href={`mailto:${BRAND.email}`}>
                {BRAND.email}
              </a>
            </HeroContactCard>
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
                        <item.icon className="h-5 w-5 text-forest-800" />
                      </div>
                      <div>
                        <div className="text-sm font-bold">{item.title}</div>
                        <div className="text-sm text-slate-600">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                  <Button as="a" href="/services">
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
                  <CheckCircle2 className="h-4 w-4 text-forest-700" />
                  Lawn care + detail work
                </div>
              </Card>
              <Card className="p-5">
                <div className="text-sm font-semibold text-slate-700">Project work</div>
                <div className="mt-2 text-sm text-slate-600">Built right the first time</div>
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-forest-700" />
                  Clear scope & timeline
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
        </div>
      </PhotoBand>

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
                <Card key={service.title} className="flex flex-col p-6">
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold-100">
                      <Icon className="h-6 w-6 text-forest-800" />
                    </div>
                    <div className="text-lg font-extrabold">{service.title}</div>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={SERVICE_HREFS[service.title]}
                    className="mt-auto inline-flex min-h-11 items-center pt-5 text-sm font-semibold text-forest-800 underline"
                  >
                    {service.title === "Yard Construction" ? "See construction services" : "Service details"}
                  </Link>
                </Card>
              );
            })}
          </div>

          <p className="mt-8 text-center text-sm text-slate-600">
            <Link className="font-semibold text-forest-800 underline" href="/services">
              Browse all service pages
            </Link>
            , including yard cleanup, decks, fences, pavers, and retaining walls.
          </p>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-lg font-extrabold">Need help choosing?</div>
                <div className="mt-1 text-sm text-slate-600">
                  Tell us what you want done and we’ll recommend the best approach.
                </div>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  as="a"
                  href={BRAND.phoneHref}
                  variant="outline"
                  onClick={() => trackEvent("phone_click", "services")}
                >
                  <Phone className="h-4 w-4" /> Call / Text
                </Button>
                <Button as="a" href="#contact" onClick={() => trackEvent("work_request_click", "services")}>
                  Request a Quote <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 border-t border-slate-200 bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <SectionTitle
            kicker="Project types"
            title="Popular yard construction work"
            desc="Fences, decks, pavers, retaining walls, and maintenance for homes in Woodburn, Portland, and surrounding Oregon cities."
          />

          <div className="flex flex-col gap-6">
            {[PROJECTS.slice(0, 4), PROJECTS.slice(4)].map((group, index) => (
              <BalancedGrid
                key={index === 0 ? "lead" : "tail"}
                className="gap-6"
                itemClassName={index === 0 ? PROJECT_LEAD_WIDTHS : PROJECT_TAIL_WIDTHS}
              >
                {group.map((project) => (
                  <Card key={project.title} className="p-5">
                    <Link href={project.href} className="flex h-full items-start gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold-100">
                        <Hammer className="h-5 w-5 text-forest-800" />
                      </div>
                      <div>
                        <div className="text-sm font-extrabold">{project.title}</div>
                        <div className="mt-1 text-sm text-slate-600">{project.note}</div>
                      </div>
                    </Link>
                  </Card>
                ))}
              </BalancedGrid>
            ))}
          </div>
        </div>
      </section>

      <section id="areas" className="scroll-mt-24 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <SectionTitle
            kicker="Service area"
            title="Areas we serve"
            desc="Canseco Yard Care LLC is based in Woodburn, Oregon and serves Portland and these surrounding cities. Open a city for services and hours, or see the full area list."
          />
          <BalancedGrid className="gap-3" itemClassName={PILL_WIDTHS}>
            {ALL_SERVICE_CITIES.map((city) => (
              <Link key={city} href={cityPageHref(city)} className={PILL}>
                {city}, OR
              </Link>
            ))}
          </BalancedGrid>
          <p className="mt-6 text-center text-sm">
            <Link className="font-semibold text-forest-800 underline" href="/areas">
              All service areas
            </Link>
          </p>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-slate-200 bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <SectionTitle kicker="FAQ" title="Common questions" desc="Quick answers before you request an estimate." />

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
                a: (
                  <>
                    Yes. We are licensed, bonded, and insured for residential yard maintenance and the construction
                    work listed on this site. <CcbLink />.
                  </>
                ),
              },
              {
                q: "Do you haul away debris and green waste?",
                a: "Yes. All green waste and job debris can be hauled away and included in your estimate.",
              },
              {
                q: "What areas do you service?",
                a: `We are based in Woodburn, Oregon and serve ${formatCityList(ALL_SERVICE_CITIES)}. City pages cover Portland, Woodburn, Happy Valley, Beaverton, Tualatin, West Linn, and Sherwood. The full list is on the service areas page.`,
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

      <section id="contact" className="scroll-mt-24 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <SectionTitle
            kicker="Contact"
            title="Request a quote"
            desc="Tell us about the work and we’ll follow up. Quote buttons on this page open the form below."
          />

          <div className="grid items-start gap-8 lg:grid-cols-2">
            <Card className="p-4 sm:p-6">
              <div id="jobber-work-request">
                <JobberWorkRequest />
              </div>
              <a
                className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-forest-800 underline"
                href={JOBBER.workRequestUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("work_request_click", "contact-fallback")}
              >
                Having trouble with the form? Open our request form directly
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Card>

            <div className="grid gap-6">
              <Card className="p-6">
                <div className="text-lg font-extrabold">Contact info</div>
                <div className="mt-4 grid gap-3 text-sm text-slate-700">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-forest-800" />
                    <a
                      className="underline"
                      href={BRAND.phoneHref}
                      onClick={() => trackEvent("phone_click", "contact")}
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-forest-800" />
                    <a className="underline" href={`mailto:${BRAND.email}`}>
                      {BRAND.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-forest-800" />
                    <span>Based in {BRAND.primaryCity}. Serving Portland and surrounding Oregon cities.</span>
                  </div>
                </div>
                <div className="mt-5">
                  <div className="text-sm font-semibold text-slate-900">Social</div>
                  <SocialLinks className="mt-1 flex flex-wrap gap-x-4" />
                </div>
              </Card>

              <Card className="p-6">
                <HoursSchedule
                  copy={HOURS.display.en}
                  titleClassName="text-lg font-extrabold tracking-tight text-slate-900"
                />
              </Card>

              <Card className="p-6">
                <div className="text-lg font-extrabold">Next steps</div>
                <ol className="mt-3 space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                    Share your address and what you want done
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                    We schedule a walkthrough (if needed)
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                    You receive a written estimate and timeline
                  </li>
                </ol>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
