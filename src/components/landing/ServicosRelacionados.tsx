import { Container } from "@/components/ui/Container";

import styles from "./Landing.module.css";

export function ServicosRelacionados() {
  return (
    <section className={styles.relatedServicesSection}>
      <Container>
        <div className={styles.relatedGrid}>
          <article className={styles.relatedCard}>
            <p className={styles.cardLabel}>CASAMENTO</p>
            <h2>Casamento estrangeiro ainda não registrado</h2>
            <p>
              Pode ser necessário transcrever o casamento antes de incluir o
              sobrenome do cônjuge.
            </p>
            <a
              href="https://www.casamentonoexterior.com.br/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Entenda como registrar o casamento estrangeiro no Brasil
              <span aria-hidden="true"> ↗</span>
            </a>
          </article>
          <article className={styles.relatedCard}>
            <p className={styles.cardLabel}>DIVÓRCIO</p>
            <h2>Divórcio estrangeiro ainda não regularizado</h2>
            <p>
              Pode ser necessário averbar ou homologar o divórcio antes de
              retirar o sobrenome do ex-cônjuge.
            </p>
            <a
              href="https://www.divorcionoexterior.com.br/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Entenda como regularizar o divórcio estrangeiro no Brasil
              <span aria-hidden="true"> ↗</span>
            </a>
          </article>
        </div>
        <div className={styles.relatedClosing}>
          <p>Se você não sabe qual procedimento vem primeiro, fale conosco.</p>
          <p>
            Na análise inicial, verificamos se o caso começa pelo casamento,
            pelo divórcio ou diretamente pela alteração do sobrenome.
          </p>
        </div>
      </Container>
    </section>
  );
}
