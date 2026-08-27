import Image from "next/image";
import Link from "next/link";
import { createElement, Fragment, type ReactNode } from "react";
import type { JSONContent } from "@tiptap/core";

import { SITE_URL } from "@/lib/constants/site";
import { gerarSlug } from "@/lib/utils/gerarSlug";
import { obterEmbedYoutube, obterUrlSegura } from "@/lib/utils/links";

import styles from "./Artigos.module.css";

interface ConteudoTiptapProps {
  conteudo: JSONContent;
}

interface SumarioItem {
  id: string;
  nivel: number;
  texto: string;
}

const classesAlinhamentoTexto: Record<string, string> = {
  left: styles.textLeft,
  center: styles.textCenter,
  right: styles.textRight,
};

const classesTamanhoMidia: Record<string, string> = {
  compacto: styles.mediaCompact,
  medio: styles.mediaMedium,
  amplo: styles.mediaWide,
};

const classesAlinhamentoMidia: Record<string, string> = {
  esquerda: styles.mediaLeft,
  centro: styles.mediaCenter,
  direita: styles.mediaRight,
};

const classesFormatoImagem: Record<string, string> = {
  horizontal: styles.imageHorizontal,
  vertical: styles.imageVertical,
  quadrado: styles.imageSquare,
};

const classesCorEditorial: Record<string, string> = {
  laranja: styles.textOrange,
  marrom: styles.textBrown,
  suave: styles.textMuted,
};

function obterClasseMidia(no: JSONContent): string {
  const tamanho = String(no.attrs?.tamanho ?? "amplo");
  const alinhamento = String(no.attrs?.alinhamento ?? "centro");
  return [
    styles.mediaBlock,
    classesTamanhoMidia[tamanho] ?? styles.mediaWide,
    classesAlinhamentoMidia[alinhamento] ?? styles.mediaCenter,
  ].join(" ");
}

function obterClasseImagem(no: JSONContent): string {
  const classeFormato =
    classesFormatoImagem[String(no.attrs?.formato ?? "original")];
  return [obterClasseMidia(no), classeFormato].filter(Boolean).join(" ");
}

function obterClasseAlinhamento(no: JSONContent): string | undefined {
  return classesAlinhamentoTexto[String(no.attrs?.textAlign ?? "")];
}

function extrairTexto(no: JSONContent): string {
  if (no.text) {
    return no.text;
  }

  return no.content?.map(extrairTexto).join("") ?? "";
}

function obterSumario(conteudo: JSONContent): SumarioItem[] {
  return (conteudo.content ?? []).flatMap((no, index) => {
    if (no.type !== "heading") {
      return [];
    }

    const nivel = Number(no.attrs?.level ?? 2);
    if (![2, 3].includes(nivel)) {
      return [];
    }

    const texto = extrairTexto(no).trim();
    if (!texto) {
      return [];
    }

    return [{ id: `${gerarSlug(texto) || "secao"}-${index}`, nivel, texto }];
  });
}

function aplicarMarcas(
  no: JSONContent,
  conteudo: ReactNode,
  key: string,
): ReactNode {
  return (no.marks ?? []).reduce<ReactNode>((marcado, marca, index) => {
    const markKey = `${key}-mark-${index}`;

    if (marca.type === "bold") {
      return <strong key={markKey}>{marcado}</strong>;
    }

    if (marca.type === "italic") {
      return <em key={markKey}>{marcado}</em>;
    }

    if (marca.type === "destaqueEditorial") {
      const classe =
        classesCorEditorial[String(marca.attrs?.cor ?? "")] ?? undefined;
      return (
        <span className={classe} key={markKey}>
          {marcado}
        </span>
      );
    }

    if (marca.type === "strike") {
      return <s key={markKey}>{marcado}</s>;
    }

    if (marca.type === "code") {
      return <code key={markKey}>{marcado}</code>;
    }

    if (marca.type === "link") {
      const href = obterUrlSegura(String(marca.attrs?.href ?? ""));
      if (!href) {
        return marcado;
      }

      const isRelative = href.startsWith("/");
      const isExternal =
        !isRelative && new URL(href).origin !== new URL(SITE_URL).origin;
      if (!isExternal) {
        const internalHref = isRelative
          ? href
          : `${new URL(href).pathname}${new URL(href).search}${new URL(href).hash}`;
        return (
          <Link key={markKey} href={internalHref}>
            {marcado}
          </Link>
        );
      }

      return (
        <a key={markKey} href={href} target="_blank" rel="noopener noreferrer">
          {marcado}
        </a>
      );
    }

    return marcado;
  }, conteudo);
}

function renderizarNo(
  no: JSONContent,
  key: string,
  indiceRaiz?: number,
): ReactNode {
  if (no.type === "text") {
    return aplicarMarcas(no, no.text ?? "", key);
  }

  const filhos = no.content?.map((filho, index) =>
    renderizarNo(filho, `${key}-${index}`),
  );

  switch (no.type) {
    case "doc":
      return <Fragment key={key}>{filhos}</Fragment>;
    case "paragraph":
      return (
        <p className={obterClasseAlinhamento(no)} key={key}>
          {filhos?.length ? filhos : <br />}
        </p>
      );
    case "heading": {
      const nivel = Math.min(Math.max(Number(no.attrs?.level ?? 2), 2), 4);
      const texto = extrairTexto(no);
      const id = `${gerarSlug(texto) || "secao"}-${indiceRaiz ?? key}`;
      return createElement(
        `h${nivel}`,
        { className: obterClasseAlinhamento(no), id, key },
        filhos,
      );
    }
    case "bulletList":
      return <ul key={key}>{filhos}</ul>;
    case "orderedList":
      return (
        <ol key={key} start={Number(no.attrs?.start ?? 1)}>
          {filhos}
        </ol>
      );
    case "listItem":
      return <li key={key}>{filhos}</li>;
    case "blockquote":
      return <blockquote key={key}>{filhos}</blockquote>;
    case "hardBreak":
      return <br key={key} />;
    case "horizontalRule":
      return <hr key={key} />;
    case "image": {
      const src = obterUrlSegura(String(no.attrs?.src ?? ""));
      if (!src) return null;
      return (
        <figure className={obterClasseImagem(no)} key={key}>
          <Image
            src={src}
            alt={String(no.attrs?.alt ?? "")}
            width={1200}
            height={800}
            sizes="(max-width: 767px) 92vw, 49rem"
          />
          {no.attrs?.title ? (
            <figcaption>{String(no.attrs.title)}</figcaption>
          ) : null}
        </figure>
      );
    }
    case "youtube": {
      const src = obterEmbedYoutube(String(no.attrs?.src ?? ""));
      if (!src) return null;
      return (
        <div
          className={`${styles.videoWrapper} ${obterClasseMidia(no)}`}
          key={key}
        >
          <iframe
            src={src}
            title={String(no.attrs?.title ?? "Vídeo do YouTube")}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      );
    }
    default:
      return filhos ? <Fragment key={key}>{filhos}</Fragment> : null;
  }
}

export function ConteudoTiptap({ conteudo }: ConteudoTiptapProps) {
  const sumario = obterSumario(conteudo);

  return (
    <>
      {sumario.length >= 3 ? (
        <nav className={styles.tableOfContents} aria-label="Sumário do artigo">
          <strong>Neste artigo</strong>
          <ol>
            {sumario.map((item) => (
              <li
                className={item.nivel === 3 ? styles.subheadingItem : undefined}
                key={item.id}
              >
                <a href={`#${item.id}`}>{item.texto}</a>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}
      <div className={styles.richContent}>
        {(conteudo.content ?? []).map((no, index) =>
          renderizarNo(no, `node-${index}`, index),
        )}
      </div>
    </>
  );
}
