import Image from "next/image";

import { Container } from "@/components/ui/Container";

import styles from "./Landing.module.css";

const destaques = [
  "Mais de 18 anos de atuação em Direito de Família",
  "Experiência com casamento e divórcio realizados no exterior",
  "Atuação em questões jurídicas internacionais",
  "Atendimento a brasileiros residentes fora do Brasil",
  "Clientes nos Estados Unidos, Portugal, Europa e outros países",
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
            Dr. Luiz Fernando Marcondes atua há mais de 18 anos em Direito de
            Família, com experiência em situações jurídicas envolvendo
            brasileiros residentes no exterior. Seu trabalho inclui questões
            relacionadas a casamento, divórcio e regularização de registros no
            Brasil, com atendimento à distância para clientes em diferentes
            países.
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
