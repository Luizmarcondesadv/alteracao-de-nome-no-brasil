import { Container } from "@/components/ui/Container";

import styles from "./Landing.module.css";

const consequencias = [
  "Exigências no embarque, no visto ou na imigração",
  "Atraso na emissão ou renovação do passaporte",
  "Dificuldade para vender ou comprar imóvel",
  "Procuração ou escritura recusada",
  "Exigências e novas despesas em inventário",
  "Documentos brasileiros e estrangeiros com sobrenomes diferentes",
];

export function Consequencias() {
  return (
    <section
      className={styles.consequences}
      aria-labelledby="consequencias-title"
    >
      <Container>
        <h2 id="consequencias-title" className={styles.consequencesTitle}>
          Essa diferença pode gerar:
        </h2>
        <ul className={styles.consequencesGrid}>
          {consequencias.map((consequencia) => (
            <li key={consequencia}>{consequencia}</li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
