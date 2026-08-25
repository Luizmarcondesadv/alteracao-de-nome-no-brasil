import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

import { ArtigoPublicacao } from "@/components/artigos/ArtigoPublicacao";
import { SITE_NAME, SITE_URL } from "@/lib/constants/site";
import {
  buscarArtigoPublicadoPorSlug,
  buscarArtigosRelacionados,
  buscarDestinoRedirect,
} from "@/services/artigos/consultasPublicas";

interface ArtigoPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ArtigoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const artigo = await buscarArtigoPublicadoPorSlug(slug);

  if (!artigo) {
    return {
      title: "Artigo não encontrado",
      robots: { index: false, follow: false },
    };
  }

  const title = artigo.seoTitle || artigo.titulo;
  const description = artigo.seoDescription || artigo.resumo;
  const canonical = artigo.seoCanonical || `${SITE_URL}/artigos/${artigo.slug}`;
  const image =
    artigo.imagemOg || artigo.imagemCapa || `${SITE_URL}/images/fotoHero.jpeg`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      images: [{ url: image, alt: artigo.imagemCapaAlt || artigo.titulo }],
      publishedTime: artigo.dataPublicacao ?? artigo.createdAt,
      modifiedTime: artigo.updatedAt,
      authors: [artigo.autor],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

export const revalidate = 60;

export default async function ArtigoPage({ params }: ArtigoPageProps) {
  const { slug } = await params;
  const artigo = await buscarArtigoPublicadoPorSlug(slug);

  if (!artigo) {
    const novoSlug = await buscarDestinoRedirect(slug);
    if (novoSlug) {
      permanentRedirect(`/artigos/${novoSlug}`);
    }
    notFound();
  }

  const relacionados = await buscarArtigosRelacionados(
    artigo.id,
    artigo.categoria,
  );
  return <ArtigoPublicacao artigo={artigo} relacionados={relacionados} />;
}
