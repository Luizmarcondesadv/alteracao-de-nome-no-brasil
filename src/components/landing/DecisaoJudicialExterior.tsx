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
            Quando a mudança foi determinada por uma sentença estrangeira,
            especialmente nos casos de alteração completa do nome, o
            procedimento pode ser diferente. Pode ser necessário homologar a
            decisão no STJ antes de atualizar o registro civil brasileiro.
          </p>
          <p>
            Na análise inicial, identificamos se o caso deve seguir diretamente
            para o cartório ou passar primeiro pelo STJ.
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
