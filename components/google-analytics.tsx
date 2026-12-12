import Script from "next/script";
import { gaMeasurementId } from "@/lib/analytics";

/** Loads GA4 only when NEXT_PUBLIC_GA_MEASUREMENT_ID is a G- measurement id. */
export function GoogleAnalytics() {
  const measurementId = gaMeasurementId();
  if (!measurementId) return null;

  const safeId = JSON.stringify(measurementId);

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};window.gtag('js',new Date());window.gtag('config',${safeId});`,
        }}
      />
      <Script
        id="ga4-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
    </>
  );
}
