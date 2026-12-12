import type { Metadata, Viewport } from "next";
import { Barlow, Big_Shoulders, IBM_Plex_Mono, Big_Shoulders_Stencil } from "next/font/google";
import { MotionConfig } from "motion/react";
import { FAQS, SITE } from "@/lib/site";
import { Tracking } from "@/components/Tracking";
import "./globals.css";

const display = Big_Shoulders({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--f-display", display: "swap" });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-body", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-mono", display: "swap" });
const stencil = Big_Shoulders_Stencil({ subsets: ["latin"], weight: ["800"], variable: "--f-stencil", display: "swap" });

const title = `${SITE.name} | Locação de caçambas para obras e reformas`;
const description = "Caçambas de 3 a 10 m³ a partir de R$ 167,91. Entrega e retirada inclusas, descarte legal com CTR e nota fiscal. Peça pelo WhatsApp!";
const shareTitle = `${SITE.name} — caçambas a partir de R$ 167,91`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: `%s | ${SITE.name}` },
  description,
  applicationName: SITE.name,
  keywords: ["locação de caçambas", "caçamba de entulho", "aluguel de caçamba", "retirada de entulho", "caçamba para obra", "caçamba para reforma"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", siteName: SITE.name, url: "/", title: shareTitle, description, images: [{ url: "/og.jpg", width: 1200, height: 630, type: "image/jpeg", alt: `${SITE.name} — locação de caçambas. Caçamba na porta, obra sem parar.` }] },
  twitter: { card: "summary_large_image", title: shareTitle, description, images: ["/og.jpg"] },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/icon-512.png", sizes: "512x512", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#efe9da", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE.url}/#business`,
      name: SITE.name,
      description,
      url: SITE.url,
      image: `${SITE.url}/og.jpg`,
      telephone: `+${SITE.phone}`,
      priceRange: "R$ 167,91 – R$ 699,91",
      openingHours: "Mo-Sa 07:00-18:00",
      areaServed: { "@type": "Country", name: "Brasil" },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable} ${mono.variable} ${stencil.variable}`}>
      <body className="font-sans">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
        <Tracking />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
