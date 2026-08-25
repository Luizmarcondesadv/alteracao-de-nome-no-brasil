import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import { Container } from "@/components/ui/Container";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./Landing.module.css";

const semRegularizar = [
  "Sua certidão continua com o sobrenome antigo.",
  "CPF, passaporte e documentos estrangeiros podem apresentar nomes diferentes.",
  "Embarques e processos migratórios podem exigir comprovações adicionais.",
  "Cartórios podem criar exigências em escrituras, procurações e inventários.",
  "Negociações podem atrasar enquanto os documentos são regularizados.",
  "Novas certidões, traduções e apostilamentos podem gerar custos inesperados.",
];

const comRegularizacao = [
  "Sua certidão brasileira passa a apresentar o sobrenome atualizado.",
  "Você ganha a base necessária para atualizar CPF, passaporte e outros documentos.",
  "Fica mais simples demonstrar sua identidade no Brasil e no exterior.",
  "Diminui a possibilidade de exigências por divergência de sobrenome.",
  "Procurações, escrituras e contratos passam a ter maior coerência documental.",
  "Você pode organizar os demais documentos antes de precisar utilizá-los.",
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
            <h3>Sem regularizar no Brasil</h3>
            <ul>
              {semRegularizar.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Você deixa para descobrir o problema quando já existe uma viagem,
              um negócio ou um prazo correndo.
            </p>
          </article>
          <article
            className={`${styles.comparisonCard} ${styles.positiveCard}`}
          >
            <h3>Com o sobrenome regularizado</h3>
            <ul>
              {comRegularizacao.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Você deixa de reagir ao problema e começa a organizar seus
              documentos com antecedência.
            </p>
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
