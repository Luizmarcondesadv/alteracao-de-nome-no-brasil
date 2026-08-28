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
            <li>
              deseja incluir ou excluir o sobrenome do cônjuge durante o
              casamento;
            </li>
            <li>
              pretende retirar o sobrenome do ex-cônjuge depois do divórcio;
            </li>
            <li>deseja incluir um sobrenome familiar.</li>
          </ul>
          <p className={styles.legalAlert}>
            Quando a alteração estiver relacionada a casamento ou divórcio
            realizado no exterior, esse estado civil precisa estar regularizado
            no Brasil.
          </p>
        </div>
      </Container>
    </section>
  );
}
