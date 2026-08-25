import { Container } from "@/components/ui/Container";

import styles from "./Landing.module.css";

export function MudancaNaoAutomatica() {
  return (
    <section className={styles.lightSection}>
      <Container className={styles.editorialNarrow}>
        <h2>A mudança não é automática no Brasil</h2>
        <div className={styles.longText}>
          <p>
            Alterar seu sobrenome no exterior não atualiza automaticamente seus
            registros brasileiros. Você pode utilizar um novo sobrenome há anos
            no país onde vive e, mesmo assim, continuar com o nome antigo na
            certidão brasileira.
          </p>
          <p>
            O problema aparece quando uma autoridade, um banco ou um cartório
            precisa comparar seus documentos. Nesse momento, pode ser necessário
            comprovar que os sobrenomes pertencem à mesma pessoa, apresentar
            certidões atualizadas ou regularizar primeiro o casamento ou o
            divórcio.
          </p>
          <p className={styles.emphasisText}>
            Quanto mais perto estiver de uma viagem, negociação ou prazo, menos
            tempo você terá para cumprir essas etapas.
          </p>
        </div>
      </Container>
    </section>
  );
}
