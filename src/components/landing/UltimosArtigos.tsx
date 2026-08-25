import Link from "next/link";

import { CardArtigo } from "@/components/artigos/CardArtigo";
import { Container } from "@/components/ui/Container";
import type { Artigo } from "@/types/artigo";

import articleStyles from "@/components/artigos/Artigos.module.css";
import styles from "./UltimosArtigos.module.css";

interface UltimosArtigosProps {
  artigos: Artigo[];
}

export function UltimosArtigos({ artigos }: UltimosArtigosProps) {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.heading}>
          <div>
            <p>CONTEÚDO JURÍDICO</p>
            <h2>Artigos sobre alteração de sobrenome no Brasil</h2>
          </div>
          <Link href="/artigos">Ver todos os artigos</Link>
        </div>
        {artigos.length ? (
          <div className={articleStyles.articlesGrid}>
            {artigos.map((artigo) => (
              <CardArtigo artigo={artigo} key={artigo.id} />
            ))}
          </div>
        ) : (
          <p className={styles.empty}>
            A central editorial está pronta para receber os primeiros conteúdos
            publicados.
          </p>
        )}
      </Container>
    </section>
  );
}
