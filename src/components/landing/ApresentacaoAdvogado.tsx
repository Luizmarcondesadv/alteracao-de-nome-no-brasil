import Image from "next/image";

import { Container } from "@/components/ui/Container";

import styles from "./Landing.module.css";

const destaques = [
  "Casamentos e divórcios realizados no exterior",
  "Alteração de nome e regularização de registros no Brasil",
  "Atendimento jurídico integralmente à distância",
  "Clientes nos Estados Unidos, Portugal e outros países",
  "Avaliação 5.0 no Google",
];

export function ApresentacaoAdvogado() {
  return (
    <section className={styles.lightSection} id="advogado">
      <Container className={styles.lawyerGrid}>
        <div className={styles.lawyerImageFrame}>
          <Image
            className={styles.lawyerImage}
            src="/images/fotoadv.webp"
            alt="Dr. Luiz Fernando Marcondes, advogado da MCDS Marcondes Advocacia"
            width={700}
            height={1050}
            sizes="(max-width: 767px) 92vw, 42vw"
          />
        </div>
        <div className={styles.lawyerContent}>
          <p className={styles.cardLabel}>QUEM ANALISARÁ SUA SITUAÇÃO</p>
          <h2>Dr. Luiz Fernando Marcondes</h2>
          <p>
            Dr. Luiz Fernando Marcondes é advogado desde 2007, com atuação em
            Direito de Família Internacional e na regularização, no Brasil, de
            situações jurídicas ocorridas no exterior. Atende brasileiros
            residentes em diferentes países e conduz os procedimentos à
            distância perante cartórios e tribunais brasileiros.
          </p>
          <ul className={styles.lawyerHighlights}>
            {destaques.map((destaque) => (
              <li key={destaque}>{destaque}</li>
            ))}
          </ul>
          <div className={styles.lawyerDetails}>
            <strong>MCDS Marcondes Advocacia</strong>
            <span>Goiânia, Goiás, Brasil</span>
            <span>OAB/GO 26.927</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
