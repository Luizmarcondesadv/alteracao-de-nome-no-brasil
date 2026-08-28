import { Container } from "@/components/ui/Container";

import styles from "./Landing.module.css";

const situacoes = [
  {
    titulo: "Casei sem mudar o sobrenome",
    texto:
      "Você manteve seu sobrenome no casamento, mas depois decidiu incluir o sobrenome do seu cônjuge. Talvez já utilize esse sobrenome no exterior e agora queira fazer a mesma alteração no Brasil.",
  },
  {
    titulo: "Mudei meu sobrenome no exterior",
    texto:
      "Green Card, Social Security, carteira de motorista ou outro documento estrangeiro já apresentam o novo sobrenome. Mas sua certidão, seu CPF ou seu passaporte brasileiro continuam diferentes.",
  },
  {
    titulo: "Mantive o sobrenome depois do divórcio",
    texto:
      "No momento do divórcio, você continuou utilizando o sobrenome do ex-cônjuge. Depois, decidiu voltar ao sobrenome anterior e agora precisa atualizar o registro brasileiro.",
  },
  {
    titulo: "Não sei onde começou a divergência",
    texto:
      "Você apenas sabe que existe um sobrenome no Brasil e outro no exterior. Analisamos sua situação para identificar onde surgiu a diferença e quais procedimentos podem estar envolvidos.",
  },
];

export function SituacoesSobrenome() {
  return (
    <section
      className={`${styles.lightSection} ${styles.compactSituationsSection}`}
    >
      <Container>
        <h2 className={styles.centeredTitle}>Qual destas situações é a sua?</h2>
        <div className={styles.situationsGrid}>
          {situacoes.map((situacao) => (
            <article className={styles.situationCard} key={situacao.titulo}>
              <span className={styles.orangeLine} aria-hidden="true" />
              <h3>{situacao.titulo}</h3>
              <p>{situacao.texto}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
