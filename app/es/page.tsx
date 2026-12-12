import { SpanishLanding } from "@/components/spanish-landing";
import { HREFLANG, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cuidado de jardines en Woodburn y Portland | Canseco Yard Care LLC",
  description:
    "Cuidado de jardines, cercas, terrazas, adoquines y muros de contención en Woodburn, Portland y ciudades cercanas de Oregón. Estimaciones sin costo. Llame al (503) 953-4276.",
  path: "/es",
  locale: "es_US",
  languages: {
    en: HREFLANG.en,
    es: HREFLANG.es,
  },
  imageAlt:
    "Canseco Yard Care LLC — cuidado de jardines en Woodburn, Portland y ciudades cercanas de Oregón",
});

export default function SpanishPage() {
  return <SpanishLanding />;
}
