import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import type { ReactNode } from "react";

import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { SITE_NAME, SITE_URL } from "@/lib/constants/site";

import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Alteração de Sobrenome no Brasil | Brasileiros no Exterior | MCDS",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Regularize seu sobrenome no Brasil mesmo morando no exterior. Entenda inclusão, retirada, artigo 57, documentos e atendimento jurídico à distância.",
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_NAME,
    url: "/",
    title: "Alteração de Sobrenome no Brasil | Brasileiros no Exterior | MCDS",
    description:
      "Regularize seu sobrenome no Brasil mesmo morando no exterior. Entenda inclusão, retirada, artigo 57, documentos e atendimento jurídico à distância.",
    images: [
      {
        url: "/images/fotoHero.jpeg",
        alt: "Atendimento da MCDS Marcondes Advocacia para alteração de sobrenome no Brasil",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alteração de Sobrenome no Brasil | MCDS",
    description:
      "Regularize seu sobrenome no Brasil mesmo morando no exterior, com atendimento jurídico à distância.",
    images: ["/images/fotoHero.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: googleSiteVerification
    ? { google: googleSiteVerification }
    : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3c2820",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR" className={poppins.variable}>
      <body>
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
