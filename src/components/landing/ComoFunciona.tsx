import { Container } from "@/components/ui/Container";

import styles from "./Landing.module.css";

const etapas = [
  {
    titulo: "Conversa inicial",
    texto:
      "Você informa onde mora, qual sobrenome utiliza no exterior e qual nome aparece nos documentos brasileiros.",
  },
  {
    titulo: "Análise da situação",
    texto:
      "Depois de entender o caso, solicitamos os documentos necessários e verificamos quais procedimentos estão envolvidos.",
  },
  {
    titulo: "Definição do caminho",
    texto:
      "Explicamos as etapas, os documentos, os honorários, as despesas e a estimativa de prazo.",
  },
  {
    titulo: "Procedimento no Brasil",
    texto:
      "Depois da contratação, providenciamos a procuração e preparamos o requerimento. Acompanhamos o Registro Civil e solicitamos a certidão atualizada.",
  },
];

export function ComoFunciona() {
  return (
    <section className={`${styles.lightSection} ${styles.compactStepsSection}`}>
      <Container>
        <h2>Como funciona</h2>
        <ol className={styles.stepsGrid}>
          {etapas.map((etapa, index) => (
            <li key={etapa.titulo}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{etapa.titulo}</h3>
              <p>{etapa.texto}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
