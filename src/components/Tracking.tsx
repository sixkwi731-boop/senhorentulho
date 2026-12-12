"use client";

import Script from "next/script";
import { useEffect } from "react";
import { SITE } from "@/lib/site";

declare global { interface Window { gtag?: (...args: unknown[]) => void } }

/** Google Ads/Analytics (mesma tag do site antigo) + evento ao clicar em WhatsApp/telefone. */
export function Tracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-track]");
      if (el && window.gtag) window.gtag("event", "contact_click", { event_label: el.dataset.track });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.googleAdsId}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${SITE.googleAdsId}');`}</Script>
    </>
  );
}
