import { Container } from "@/components/ui/Container";

import styles from "./Landing.module.css";

export function AtendimentoDistancia() {
  return (
    <section className={styles.darkSection}>
      <Container className={styles.distanceGrid}>
        <div>
          <p className={styles.eyebrow}>ATENDIMENTO À DISTÂNCIA</p>
          <h2>Você pode resolver sem viajar ao Brasil</h2>
        </div>
        <div className={styles.longTextDark}>
          <p>
            Em muitos casos, a alteração de sobrenome pode ser conduzida no
            Brasil por meio de representante. A procuração confere ao escritório
            os poderes necessários para apresentar o pedido.
          </p>
          <p>
            Com esses poderes, preparamos o requerimento, organizamos os
            documentos e apresentamos o pedido ao Registro Civil. Depois,
            acompanhamos as eventuais exigências e solicitamos a certidão
            atualizada.
          </p>
          <p className={styles.distanceClosing}>
            Você acompanha tudo à distância, sem precisar viajar ao Brasil.
          </p>
        </div>
      </Container>
    </section>
  );
}
