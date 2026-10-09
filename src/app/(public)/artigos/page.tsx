import type { Metadata } from "next";

import { ListaArtigos } from "@/components/artigos/ListaArtigos";
import { Container } from "@/components/ui/Container";
import {
  DEFAULT_SOCIAL_IMAGE,
  DEFAULT_SOCIAL_IMAGE_ALT,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants/site";
import { buscarArtigosPublicados } from "@/services/artigos/consultasPublicas";

import styles from "@/components/artigos/Artigos.module.css";

interface ArtigosPageProps {
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({
  searchParams,
}: ArtigosPageProps): Promise<Metadata> {
  const params = await searchParams;
  const pagina = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);
  const canonical = pagina > 1 ? `/artigos?page=${pagina}` : "/artigos";

  return {
    title: "Artigos sobre Alteração de Sobrenome no Brasil",
    description:
      "Artigos jurídicos sobre alteração de sobrenome no Brasil, artigo 57, casamento, divórcio, documentos e regularização para brasileiros no exterior.",
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: SITE_NAME,
      url: `${SITE_URL}${canonical}`,
      title: "Artigos sobre Alteração de Sobrenome no Brasil | MCDS",
      description:
        "Conteúdo jurídico sobre alteração de sobrenome e regularização de documentos para brasileiros no exterior.",
      images: [
        {
          url: DEFAULT_SOCIAL_IMAGE,
          alt: DEFAULT_SOCIAL_IMAGE_ALT,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Artigos sobre Alteração de Sobrenome no Brasil | MCDS",
      description:
        "Conteúdo jurídico sobre alteração de sobrenome e regularização de documentos para brasileiros no exterior.",
      images: [{ url: DEFAULT_SOCIAL_IMAGE, alt: DEFAULT_SOCIAL_IMAGE_ALT }],
    },
  };
}

export const revalidate = 60;

export default async function ArtigosPage({ searchParams }: ArtigosPageProps) {
  const params = await searchParams;
  const paginaAtual = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);
  const pagina = await buscarArtigosPublicados(paginaAtual, 9);

  return (
    <>
      <header className={styles.articlesHero}>
        <Container>
          <p>CENTRAL EDITORIAL MCDS</p>
          <h1>Artigos sobre alteração de sobrenome no Brasil</h1>
          <p>
            Informações jurídicas para brasileiros que vivem no exterior e
            precisam manter os documentos brasileiros coerentes com o nome
            utilizado fora do país.
          </p>
        </Container>
      </header>
      <section className={styles.articlesSection}>
        <Container>
          <ListaArtigos pagina={pagina} />
        </Container>
      </section>
    </>
  );
}
