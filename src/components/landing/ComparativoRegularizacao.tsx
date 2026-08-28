import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import { Container } from "@/components/ui/Container";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./Landing.module.css";

const semRegularizar = [
  "Certidão com o sobrenome antigo.",
  "Documentos podem apresentar nomes diferentes.",
  "Viagens e imigração podem exigir comprovações extras.",
  "Imóveis, procurações e inventários podem enfrentar exigências.",
  "Atrasos podem gerar novas despesas.",
];

const comRegularizacao = [
  "Certidão brasileira com o sobrenome atualizado.",
  "Base para atualizar CPF, passaporte e outros documentos.",
  "Maior coerência entre seus documentos no Brasil e no exterior.",
  "Menos exigências por divergência de nome.",
  "Mais segurança em viagens, contratos e patrimônio.",
];

export function ComparativoRegularizacao() {
  return (
    <section className={styles.darkSection}>
      <Container>
        <h2 className={styles.centeredTitle}>
          Continuar como está ou começar a regularizar?
        </h2>
        <div className={styles.comparisonGrid}>
          <article
            className={`${styles.comparisonCard} ${styles.negativeCard}`}
          >
            <h3>Sem regularização</h3>
            <ul>
              {semRegularizar.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article
            className={`${styles.comparisonCard} ${styles.positiveCard}`}
          >
            <h3>Sobrenome regularizado</h3>
            <ul>
              {comRegularizacao.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
        <p className={styles.comparisonNotice}>
          A alteração da certidão não atualiza automaticamente os demais
          documentos. Depois da averbação, cada cadastro deverá ser atualizado
          perante o órgão responsável.
        </p>
        <div className={styles.centeredAction}>
          <LinkRastreavel
            className={styles.primaryCta}
            href={criarLinkWhatsApp()}
            eventName="whatsapp_comparativo"
            target="_blank"
            rel="noopener noreferrer"
          >
            Quero saber o que está pendente
          </LinkRastreavel>
        </div>
      </Container>
    </section>
  );
}
