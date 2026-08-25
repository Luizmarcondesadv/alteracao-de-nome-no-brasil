import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import { Container } from "@/components/ui/Container";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./Landing.module.css";

export function ChamadaFinal() {
  return (
    <section className={styles.finalCta}>
      <Container className={styles.finalCtaContent}>
        <h2>
          O documento que você deixa para regularizar hoje pode ser exatamente o
          documento que vão exigir <span>amanhã.</span>
        </h2>
        <div>
          <p>Talvez seu caso exija apenas a alteração do sobrenome.</p>
          <p>
            Talvez seja necessário regularizar primeiro o casamento ou o
            divórcio. Descobrir isso agora permite organizar os documentos e os
            prazos antes de uma viagem, um processo de imigração, uma escritura
            ou um inventário.
          </p>
        </div>
        <LinkRastreavel
          className={styles.primaryCta}
          href={criarLinkWhatsApp()}
          eventName="whatsapp_final"
          target="_blank"
          rel="noopener noreferrer"
        >
          Analisar minha situação agora
        </LinkRastreavel>
        <p className={styles.finalCtaNote}>
          Conte brevemente sua situação pelo WhatsApp. Durante o atendimento,
          informaremos quais documentos serão necessários.
        </p>
      </Container>
    </section>
  );
}
