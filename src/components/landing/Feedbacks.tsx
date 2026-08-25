import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import { Container } from "@/components/ui/Container";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./Landing.module.css";

const feedbackPlaceholders = [1, 2, 3];

export function Feedbacks() {
  return (
    <section className={styles.darkSection}>
      <Container>
        <h2 className={styles.feedbackTitle}>
          Quem precisou resolver uma pendência no Brasil conta como foi o
          atendimento
        </h2>
        <div className={styles.feedbackScroller}>
          {feedbackPlaceholders.map((placeholder) => (
            <article className={styles.feedbackCard} key={placeholder}>
              <span className={styles.placeholderLabel}>CONTEÚDO PENDENTE</span>
              <p>
                Espaço reservado para um depoimento real, que será incluído
                quando o conteúdo autorizado for fornecido pelo escritório.
              </p>
              <footer>Nome e país serão informados com o relato real.</footer>
            </article>
          ))}
        </div>
        <p className={styles.feedbackDisclaimer}>
          Cada caso possui documentos, exigências e procedimentos próprios. Os
          relatos apresentam experiências individuais.
        </p>
        <LinkRastreavel
          className={styles.primaryCta}
          href={criarLinkWhatsApp()}
          eventName="whatsapp_feedbacks"
          target="_blank"
          rel="noopener noreferrer"
        >
          Falar com o advogado sobre minha situação
        </LinkRastreavel>
      </Container>
    </section>
  );
}
