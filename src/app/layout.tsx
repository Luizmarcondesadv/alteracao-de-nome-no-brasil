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
    "Mudou seu sobrenome no exterior e precisa atualizar seu nome no Brasil? A MCDS atua em pedidos de inclusão, exclusão e alteração de sobrenome, inclusive pelo artigo 57.",
  applicationName: SITE_NAME,
  creator: "Dr. Luiz Fernando Marcondes",
  publisher: SITE_NAME,
  category: "Serviços jurídicos",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    address: false,
    email: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/feed.xml" },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_NAME,
    url: "/",
    title: "Alteração de Sobrenome no Brasil | Brasileiros no Exterior | MCDS",
    description:
      "Regularize seu sobrenome no Brasil mesmo morando no exterior. Entenda inclusão, retirada, artigo 57, documentos e atendimento jurídico à distância.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alteração de Sobrenome no Brasil | MCDS",
    description:
      "Regularize seu sobrenome no Brasil mesmo morando no exterior, com atendimento jurídico à distância.",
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
  themeColor: "#f88123",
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
