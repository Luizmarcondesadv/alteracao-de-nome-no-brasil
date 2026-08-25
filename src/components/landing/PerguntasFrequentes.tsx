import { Container } from "@/components/ui/Container";

import styles from "./Landing.module.css";

const perguntas = [
  {
    pergunta: "Documentos com sobrenomes diferentes podem afetar uma viagem?",
    resposta:
      "Não necessariamente. Mas a divergência pode gerar pedidos de comprovação. Se o problema surgir próximo ao embarque e não houver tempo para obter os documentos necessários, a viagem pode ser afetada.",
  },
  {
    pergunta: "Preciso viajar ao Brasil?",
    resposta:
      "Não. Você assina digitalmente uma procuração pública, e o escritório conduz o procedimento no Brasil.",
  },
  {
    pergunta: "Preciso ir ao consulado?",
    resposta:
      "Não. A procuração pública pode ser assinada digitalmente, sem comparecimento ao consulado.",
  },
  {
    pergunta: "Preciso entrar com processo judicial?",
    resposta:
      "Em determinadas situações previstas no artigo 57, a alteração pode ser solicitada diretamente ao Registro Civil. Casos fora dessas hipóteses exigem outro caminho.",
  },
  {
    pergunta: "Meu casamento ou divórcio precisa estar regularizado?",
    resposta:
      "O estado civil precisa estar correto no Brasil. Dependendo do caso, pode ser necessário registrar o casamento ou regularizar o divórcio antes da alteração.",
  },
  {
    pergunta: "Quanto tempo demora?",
    resposta:
      "O prazo depende do cartório, dos documentos e da existência de alguma etapa anterior. Por isso, é importante identificar a pendência antes de surgir uma viagem, negociação ou prazo.",
  },
];

export function PerguntasFrequentes() {
  return (
    <section className={styles.faqSection}>
      <Container className={styles.faqGrid}>
        <div>
          <p className={styles.eyebrow}>DÚVIDAS COMUNS</p>
          <h2>Perguntas frequentes</h2>
        </div>
        <div className={styles.accordion}>
          {perguntas.map((item) => (
            <details key={item.pergunta}>
              <summary>{item.pergunta}</summary>
              <p>{item.resposta}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
