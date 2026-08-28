import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import { Container } from "@/components/ui/Container";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./Landing.module.css";

export function DecisaoJudicialExterior() {
  return (
    <section className={styles.judicialDecisionSection}>
      <Container>
        <article className={styles.judicialDecisionCard}>
          <h2>Seu nome foi alterado por decisão judicial no exterior?</h2>
          <p>
            Quando a alteração foi determinada por uma decisão estrangeira,
            especialmente nos casos de mudança completa do nome, pode ser
            necessária a homologação no STJ antes da atualização do registro
            civil brasileiro.
          </p>
          <p>
            No atendimento, identificamos se o caso deve seguir diretamente para
            o cartório ou passar primeiro pelo STJ.
          </p>
          <LinkRastreavel
            className={styles.primaryCta}
            href={criarLinkWhatsApp()}
            eventName="whatsapp_decisao_judicial_exterior"
            target="_blank"
            rel="noopener noreferrer"
          >
            Descobrir o caminho do meu caso
          </LinkRastreavel>
        </article>
      </Container>
    </section>
  );
}
