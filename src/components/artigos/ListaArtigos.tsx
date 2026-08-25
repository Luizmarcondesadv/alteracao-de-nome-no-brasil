import Link from "next/link";

import { CardArtigo } from "@/components/artigos/CardArtigo";
import type { PaginaArtigos } from "@/types/artigo";

import styles from "./Artigos.module.css";

interface ListaArtigosProps {
  pagina: PaginaArtigos;
}

export function ListaArtigos({ pagina }: ListaArtigosProps) {
  if (!pagina.artigos.length) {
    return (
      <div className={styles.emptyState}>
        <h2>Nenhum artigo publicado ainda.</h2>
        <p>
          Os conteúdos aparecerão aqui assim que forem publicados pelo
          escritório.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className={styles.articlesGrid}>
        {pagina.artigos.map((artigo) => (
          <CardArtigo artigo={artigo} key={artigo.id} />
        ))}
      </div>
      {pagina.totalPaginas > 1 ? (
        <nav className={styles.pagination} aria-label="Paginação dos artigos">
          {pagina.paginaAtual > 1 ? (
            <Link href={`/artigos?page=${pagina.paginaAtual - 1}`}>
              ← Anteriores
            </Link>
          ) : (
            <span />
          )}
          <span>
            Página {pagina.paginaAtual} de {pagina.totalPaginas}
          </span>
          {pagina.paginaAtual < pagina.totalPaginas ? (
            <Link href={`/artigos?page=${pagina.paginaAtual + 1}`}>
              Próximos →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      ) : null}
    </>
  );
}
