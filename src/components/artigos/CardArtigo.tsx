import Image from "next/image";
import Link from "next/link";

import { formatarData } from "@/lib/utils/formatarData";
import type { Artigo } from "@/types/artigo";

import styles from "./Artigos.module.css";

interface CardArtigoProps {
  artigo: Artigo;
}

export function CardArtigo({ artigo }: CardArtigoProps) {
  const imagem = artigo.imagemCapa ?? "/images/fotohero.webp";
  const alt = artigo.imagemCapa
    ? artigo.imagemCapaAlt
    : "Atendimento jurídico da MCDS Marcondes Advocacia";

  return (
    <article className={styles.articleCard}>
      <Link
        className={styles.cardImageLink}
        href={`/artigos/${artigo.slug}`}
        tabIndex={-1}
      >
        <Image
          className={styles.cardImage}
          src={imagem}
          alt={alt}
          width={760}
          height={480}
          sizes="(max-width: 767px) 92vw, (max-width: 1199px) 44vw, 25vw"
        />
      </Link>
      <div className={styles.cardContent}>
        <div className={styles.cardMeta}>
          {artigo.categoria ? <span>{artigo.categoria}</span> : null}
          <time dateTime={artigo.dataPublicacao ?? undefined}>
            {formatarData(artigo.dataPublicacao)}
          </time>
        </div>
        <h2>
          <Link href={`/artigos/${artigo.slug}`}>{artigo.titulo}</Link>
        </h2>
        <p>{artigo.resumo}</p>
        <Link className={styles.readMore} href={`/artigos/${artigo.slug}`}>
          Ler artigo <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
