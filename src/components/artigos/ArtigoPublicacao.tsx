import Image from "next/image";
import Link from "next/link";

import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import { RastrearArtigo } from "@/components/analytics/RastrearArtigo";
import { CardArtigo } from "@/components/artigos/CardArtigo";
import { ConteudoTiptap } from "@/components/artigos/ConteudoTiptap";
import { Container } from "@/components/ui/Container";
import {
  DEFAULT_SOCIAL_IMAGE,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  SITE_NAME,
  SITE_URL,
  YOUTUBE_URL,
} from "@/lib/constants/site";
import { calcularTempoLeitura } from "@/lib/utils/artigos";
import { formatarData } from "@/lib/utils/formatarData";
import { criarLinkWhatsApp } from "@/lib/utils/links";
import type { Artigo } from "@/types/artigo";

import styles from "./Artigos.module.css";

interface ArtigoPublicacaoProps {
  artigo: Artigo;
  relacionados?: Artigo[];
  isPreview?: boolean;
}

export function ArtigoPublicacao({
  artigo,
  relacionados = [],
  isPreview = false,
}: ArtigoPublicacaoProps) {
  const canonical = artigo.seoCanonical || `${SITE_URL}/artigos/${artigo.slug}`;
  const imagem = artigo.imagemOg || artigo.imagemCapa || DEFAULT_SOCIAL_IMAGE;
  const dataPublicacao = artigo.dataPublicacao ?? artigo.createdAt;
  const tempoLeitura = calcularTempoLeitura(artigo.conteudo);
  const nomeAutorSchema = artigo.autor.replace(/^Dr(?:a)?\.\s+/iu, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: artigo.titulo,
    description: artigo.seoDescription || artigo.resumo,
    image: [imagem],
    datePublished: dataPublicacao,
    dateModified: artigo.updatedAt,
    inLanguage: "pt-BR",
    isAccessibleForFree: true,
    articleSection: artigo.categoria || undefined,
    keywords: artigo.palavraChavePrincipal || undefined,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#advogado`,
      name: nomeAutorSchema,
      honorificPrefix: "Dr.",
      jobTitle: "Advogado",
      identifier: artigo.oabAutor,
      url: `${SITE_URL}/#advogado`,
      sameAs: [FACEBOOK_URL, INSTAGRAM_URL, YOUTUBE_URL],
      worksFor: { "@id": `${SITE_URL}/#escritorio` },
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#escritorio`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo-mcds.webp`,
      },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    url: canonical,
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Início",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Artigos",
        item: `${SITE_URL}/artigos`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: artigo.titulo,
        item: canonical,
      },
    ],
  };

  return (
    <>
      {!isPreview ? <RastrearArtigo slug={artigo.slug} /> : null}
      {!isPreview ? (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
            }}
          />
        </>
      ) : null}
      <article className={styles.articlePage}>
        {isPreview ? (
          <div className={styles.previewBanner}>
            Pré-visualização administrativa
          </div>
        ) : null}
        <Container className={styles.articleHeader}>
          <nav className={styles.breadcrumbs} aria-label="Navegação estrutural">
            <Link href="/">Início</Link>
            <span aria-hidden="true">/</span>
            <Link href="/artigos">Artigos</Link>
            <span aria-hidden="true">/</span>
            <span>{artigo.titulo}</span>
          </nav>
          {artigo.categoria ? (
            <p className={styles.articleCategory}>{artigo.categoria}</p>
          ) : null}
          <h1>{artigo.titulo || "Artigo sem título"}</h1>
          {artigo.resumo ? (
            <p className={styles.articleSummary}>{artigo.resumo}</p>
          ) : null}
          <div className={styles.articleByline}>
            <span>
              Por <strong>{artigo.autor}</strong>
              {artigo.oabAutor ? ` · ${artigo.oabAutor}` : ""}
            </span>
            <span>
              Publicado em{" "}
              <time dateTime={dataPublicacao}>
                {formatarData(dataPublicacao)}
              </time>
            </span>
            {tempoLeitura ? <span>{tempoLeitura} min de leitura</span> : null}
            {artigo.updatedAt !== artigo.createdAt ? (
              <span>
                Atualizado em{" "}
                <time dateTime={artigo.updatedAt}>
                  {formatarData(artigo.updatedAt)}
                </time>
              </span>
            ) : null}
          </div>
        </Container>
        {artigo.imagemCapa ? (
          <Container className={styles.coverContainer}>
            <Image
              className={styles.articleCover}
              src={artigo.imagemCapa}
              alt={artigo.imagemCapaAlt}
              width={1280}
              height={720}
              sizes="(max-width: 767px) 92vw, 76rem"
              priority
            />
          </Container>
        ) : null}
        <Container className={styles.readingContainer}>
          <ConteudoTiptap conteudo={artigo.conteudo} />
          <aside className={styles.articleCta}>
            <h2>Precisa entender o que regularizar no Brasil?</h2>
            <p>
              Conte onde mora e quais sobrenomes aparecem nos seus documentos. A
              situação será analisada individualmente.
            </p>
            <LinkRastreavel
              href={criarLinkWhatsApp()}
              eventName="whatsapp_artigo"
              target="_blank"
              rel="noopener noreferrer"
            >
              Analisar minha situação no WhatsApp
            </LinkRastreavel>
          </aside>
        </Container>
      </article>
      {relacionados.length ? (
        <section className={styles.relatedArticles}>
          <Container>
            <h2>Leia também</h2>
            <div className={styles.articlesGrid}>
              {relacionados.map((relacionado) => (
                <CardArtigo artigo={relacionado} key={relacionado.id} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
