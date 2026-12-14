"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Fence,
  Flower2,
  Grid2x2,
  Hammer,
  Layers,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Shovel,
  type LucideIcon,
} from "lucide-react";
import { BalancedGrid, PILL_WIDTHS, SERVICE_LEAD_WIDTHS, SERVICE_TAIL_WIDTHS } from "@/components/balanced-grid";
import { CcbLink } from "@/components/ccb-link";
import { HeroContactCard, HoursSchedule } from "@/components/hours-schedule";
import JobberWorkRequest from "@/components/jobber-work-request";
import { PhotoBand } from "@/components/photo-band";
import { Badge, Button, Card, SectionTitle } from "@/components/ui";
import { STOCK } from "@/lib/stock-images";
import { trackEvent } from "@/lib/analytics";
import { cityPageHref, serviceHref, type ServiceSlug } from "@/lib/routes";
import { ALL_SERVICE_CITIES, BRAND, HOURS, JOBBER, LICENSE_TRUST } from "@/lib/site";

const PILL =
  "flex h-full min-h-12 w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center text-sm font-semibold text-slate-800 hover:border-gold-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700";

const SERVICES: {
  title: string;
  englishName: string;
  slug: ServiceSlug;
  summary: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Mantenimiento de jardines y césped",
    englishName: "Yard Maintenance",
    slug: "yard-maintenance",
    summary:
      "Corte y bordeado cada semana o cada dos semanas, poda de setos y arbustos, limpiezas de temporada y retiro de hojas.",
    icon: Leaf,
  },
  {
    title: "Limpieza de jardines",
    englishName: "Yard Cleanup",
    slug: "yard-cleanup",
    summary:
      "Una visita para poner el jardín al día: hojas, bordes crecidos y desechos verdes. El retiro puede incluirse en el estimado.",
    icon: Shovel,
  },
  {
    title: "Mantenimiento de jardines ornamentales",
    englishName: "Garden Maintenance",
    slug: "garden-maintenance",
    summary:
      "Quitar maleza, renovar el mantillo y cuidar los macizos. Este trabajo va aparte del corte de césped.",
    icon: Flower2,
  },
  {
    title: "Terrazas y decks",
    englishName: "Decks",
    slug: "decks",
    summary:
      "Construcción de terrazas y decks. Los materiales, el tamaño y los tiempos quedan en el estimado escrito.",
    icon: Hammer,
  },
  {
    title: "Cercas y portones",
    englishName: "Fences & Gates",
    slug: "fences-and-gates",
    summary:
      "Cercas de cedro, portones, reparaciones y reemplazos. Confirmamos el largo, la altura y la cantidad de portones antes del estimado.",
    icon: Fence,
  },
  {
    title: "Adoquines y caminos",
    englishName: "Pavers & Walkways",
    slug: "pavers-and-walkways",
    summary:
      "Caminos, patios y descansos de adoquín. El estimado incluye lo que hay que retirar, el acceso y la superficie nueva.",
    icon: Grid2x2,
  },
  {
    title: "Muros de contención",
    englishName: "Retaining Walls",
    slug: "retaining-walls",
    summary:
      "Muros pequeños y medianos, con la nivelación que haga falta. Si el trabajo se sale de ese alcance, se lo decimos.",
    icon: Layers,
  },
];

export function SpanishLanding() {
  return (
    <main lang="es" id="top">
      <PhotoBand image={STOCK.heroYard} priority>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge className="whitespace-nowrap">{LICENSE_TRUST.es}</Badge>
              <CcbLink variant="chip" newTabLabel=" (se abre en una pestaña nueva)" />
              <Badge className="whitespace-nowrap">Estimaciones sin costo</Badge>
              <Badge>Woodburn, Portland y ciudades cercanas</Badge>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl font-extrabold tracking-tight text-cream sm:text-5xl"
            >
              Cuidado de jardines para su casa o propiedad en Woodburn y el área de Portland.
            </motion.h1>

            <p className="mt-4 text-base leading-relaxed text-cream sm:text-lg">
              Somos Canseco Yard Care LLC. Ofrecemos cuidado de jardines, paisajismo de mantenimiento, cercas,
              terrazas y decks, adoquines y muros de contención. Trabajamos con propietarios y administradores de
              propiedades. La estimación es sin costo.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href="#contacto" variant="gold" onClick={() => trackEvent("work_request_click", "es-hero")}>
                Solicitar un estimado <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                as="a"
                href={BRAND.phoneHref}
                variant="outline"
                onClick={() => trackEvent("phone_click", "es-hero")}
              >
                <Phone className="h-4 w-4" /> Llamar o enviar texto
              </Button>
            </div>

            <div className="mt-7 grid gap-3 text-sm text-cream sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-500" /> Precio claro en el estimado
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-500" /> Horarios confiables
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-500" /> Acabado limpio y retiro de desechos
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-500" /> Mantenimiento y construcción
              </div>
            </div>

            <HeroContactCard title="Contacto rápido" hours={<HoursSchedule copy={HOURS.display.es} />}>
              Llame o envíe un texto al{" "}
              <a
                className="whitespace-nowrap font-medium text-slate-900 underline"
                href={BRAND.phoneHref}
                onClick={() => trackEvent("phone_click", "es-hero-fast-contact")}
              >
                {BRAND.phoneDisplay}
              </a>{" "}
              o escriba a{" "}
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
                <div className="text-sm font-semibold text-slate-700">En qué nos enfocamos</div>
                <div className="mt-2 text-2xl font-extrabold tracking-tight">
                  Mantenimiento al día y obras hechas para durar
                </div>
                <div className="mt-4 grid gap-3">
                  {[
                    {
                      icon: Leaf,
                      title: "Bordes limpios",
                      desc: "Corte, bordeado y detalle del césped.",
                    },
                    {
                      icon: Flower2,
                      title: "Macizos cuidados",
                      desc: "Maleza controlada y camas en orden.",
                    },
                    {
                      icon: Hammer,
                      title: "Construcción exterior",
                      desc: "Caminos, decks, cercas y muros de contención.",
                    },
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
                  <Button as="a" href="#servicios">
                    Ver servicios <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button as="a" href="#zonas" variant="outline">
                    Ver ciudades
                  </Button>
                </div>
              </div>
            </Card>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Card className="p-5">
                <div className="text-sm font-semibold text-slate-700">Mantenimiento habitual</div>
                <div className="mt-2 text-sm text-slate-600">Rutas semanales o quincenales</div>
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-forest-700" />
                  Cuidado del césped y detalle
                </div>
              </Card>
              <Card className="p-5">
                <div className="text-sm font-semibold text-slate-700">Proyectos</div>
                <div className="mt-2 text-sm text-slate-600">Alcance y tiempos por escrito</div>
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-forest-700" />
                  El estimado dice qué incluye
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
        </div>
      </PhotoBand>

      <section id="servicios" className="scroll-mt-24 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <SectionTitle
            kicker="Servicios"
            title="Mantenimiento y construcción"
            desc="Estos son los siete servicios que ofrecemos. Puede pedir uno o combinarlos. Cada trabajo se cotiza según la propiedad; en esta página no hay precios."
          />

          <div className="flex flex-col gap-6">
            {[SERVICES.slice(0, 4), SERVICES.slice(4)].map((group, index) => (
              <BalancedGrid
                key={index === 0 ? "lead" : "tail"}
                className="gap-6"
                itemClassName={index === 0 ? SERVICE_LEAD_WIDTHS : SERVICE_TAIL_WIDTHS}
              >
                {group.map((service) => {
                  const Icon = service.icon;
                  return (
                    <Card key={service.slug} className="flex flex-col p-6">
                      <div className="flex items-start gap-3">
                        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold-100">
                          <Icon className="h-6 w-6 text-forest-800" />
                        </div>
                        <div>
                          <div className="text-lg font-extrabold leading-tight">{service.title}</div>
                          <div className="mt-1 text-xs font-medium text-slate-500">{service.englishName}</div>
                        </div>
                      </div>
                      <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">{service.summary}</p>
                      <Link
                        href={serviceHref(service.slug)}
                        className="mt-auto inline-flex min-h-11 items-center pt-5 text-sm font-semibold text-forest-800 underline"
                      >
                        Detalles en inglés
                      </Link>
                    </Card>
                  );
                })}
              </BalancedGrid>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-lg font-extrabold">¿No sabe cuál servicio necesita?</div>
                <div className="mt-1 text-sm text-slate-600">
                  Cuéntenos qué quiere hacer y le recomendamos la mejor opción.
                </div>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  as="a"
                  href={BRAND.phoneHref}
                  variant="outline"
                  onClick={() => trackEvent("phone_click", "es-services")}
                >
                  <Phone className="h-4 w-4" /> Llamar o enviar texto
                </Button>
                <Button as="a" href="#contacto" onClick={() => trackEvent("work_request_click", "es-services")}>
                  Solicitar un estimado <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="zonas" className="scroll-mt-24 border-t border-slate-200 bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <SectionTitle
            kicker="Zona de servicio"
            title="Ciudades donde trabajamos"
            desc="Canseco Yard Care LLC tiene su base en Woodburn, Oregón, y atiende Portland y estas ciudades cercanas."
          />
          <BalancedGrid className="gap-3" itemClassName={PILL_WIDTHS}>
            {ALL_SERVICE_CITIES.map((city) => (
              <Link key={city} href={cityPageHref(city)} className={PILL}>
                {city}, OR
              </Link>
            ))}
          </BalancedGrid>
          <p className="mt-6 text-center text-sm text-slate-600">
            <Link className="font-semibold text-forest-800 underline" href="/areas">
              Todas las zonas de servicio
            </Link>{" "}
            están en inglés.
          </p>
        </div>
      </section>

      <section id="contacto" className="scroll-mt-24 border-t border-slate-200 bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <SectionTitle
            kicker="Contacto"
            title="Horas y contacto"
            desc="Cuéntenos el trabajo y la ciudad, y le damos seguimiento. El formulario de abajo es la solicitud de trabajo."
          />

          <div className="grid items-start gap-8 lg:grid-cols-2">
            <Card className="p-4 sm:p-6">
              <p className="mb-4 text-sm text-slate-600">El formulario está en inglés.</p>
              <div id="jobber-work-request">
                <JobberWorkRequest />
              </div>
              <a
                className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-forest-800 underline"
                href={JOBBER.workRequestUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("work_request_click", "es-contact-fallback")}
              >
                ¿El formulario no abre? Solicitar trabajo aquí
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </Card>

            <div className="grid gap-6">
              <Card className="p-6">
                <div className="text-lg font-extrabold">Datos de contacto</div>
                <div className="mt-4 grid gap-3 text-sm text-slate-700">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 shrink-0 text-forest-800" />
                    <a
                      className="underline"
                      href={BRAND.phoneHref}
                      onClick={() => trackEvent("phone_click", "es-contact")}
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 shrink-0 text-forest-800" />
                    <a className="underline" href={`mailto:${BRAND.email}`}>
                      {BRAND.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest-800" />
                    <span>Con base en Woodburn, Oregón. Atendemos Portland y las ciudades cercanas.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 shrink-0 text-forest-800" />
                    <a
                      className="underline"
                      href={JOBBER.workRequestUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("work_request_click", "es-contact")}
                    >
                      Solicitud de trabajo
                      <span className="sr-only"> (se abre en una pestaña nueva)</span>
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 shrink-0 text-forest-800" />
                    <a
                      className="underline"
                      href={JOBBER.clientHubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("client_hub_click", "es-contact")}
                    >
                      Portal de clientes
                      <span className="sr-only"> (se abre en una pestaña nueva)</span>
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <HoursSchedule
                  copy={HOURS.display.es}
                  titleClassName="text-lg font-extrabold tracking-tight text-slate-900"
                />
              </Card>

              <Card className="p-6">
                <div className="text-lg font-extrabold">Qué sigue</div>
                <ol className="mt-3 space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                    Comparta la dirección de la propiedad y qué desea que hagamos
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                    Si hace falta, agendamos una visita para ver el lugar
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                    Usted recibe un estimado por escrito y un plazo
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
