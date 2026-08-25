import { Container } from "@/components/ui/Container";

import styles from "./Landing.module.css";

export function AlteracaoCartorio() {
  return (
    <section className={styles.darkSection}>
      <Container className={styles.legalGrid}>
        <div>
          <p className={styles.eyebrow}>
            ARTIGO 57 DA LEI DE REGISTROS PÚBLICOS
          </p>
          <h2>A alteração pode ser feita diretamente no cartório?</h2>
        </div>
        <div className={styles.legalText}>
          <p className={styles.legalAnswer}>Em muitos casos, sim.</p>
          <p>
            O artigo 57 da Lei de Registros Públicos permite determinadas
            inclusões e retiradas de sobrenome diretamente no Registro Civil,
            sem processo judicial.
          </p>
          <p>Essa possibilidade pode atender quem:</p>
          <ul>
            <li>deseja incluir o sobrenome do cônjuge depois do casamento;</li>
            <li>passou a utilizar outro sobrenome no exterior;</li>
            <li>
              manteve o sobrenome depois do divórcio e decidiu retirá-lo
              posteriormente.
            </li>
          </ul>
          <p className={styles.legalAlert}>
            Mas o estado civil precisa estar correto no Brasil.
          </p>
        </div>
      </Container>
    </section>
  );
}
