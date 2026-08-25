import Image from "next/image";

import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import { Container } from "@/components/ui/Container";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./Landing.module.css";

export function HeroPrincipal() {
  const googleReviewUrl = process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ?? "";

  return (
    <section className={styles.hero}>
      <Container className={styles.heroGrid}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>ALTERAÇÃO DE SOBRENOME NO BRASIL</p>
          <h1>Mudou seu sobrenome no exterior e não regularizou no Brasil?</h1>
          <p className={styles.heroConsequence}>
            Seus documentos brasileiros podem continuar no nome antigo.
          </p>
          <p className={styles.heroSupport}>
            A divergência pode aparecer no embarque, na imigração, na renovação
            do passaporte, em uma escritura ou durante um inventário.
          </p>
          <LinkRastreavel
            className={styles.primaryCta}
            href={criarLinkWhatsApp()}
            eventName="whatsapp_hero"
            target="_blank"
            rel="noopener noreferrer"
          >
            Analisar minha situação no WhatsApp
          </LinkRastreavel>
          <a
            className={styles.googleReview}
            href={googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span aria-label="Cinco estrelas">★★★★★</span> Avaliação 5.0 no
            Google
          </a>
        </div>
        <div className={styles.heroImageFrame}>
          <Image
            className={styles.heroImage}
            src="/images/fotoHero.jpeg"
            alt="Dr. Luiz Fernando Marcondes durante atendimento jurídico"
            width={693}
            height={1040}
            sizes="(max-width: 767px) 88vw, 42vw"
            priority
          />
        </div>
      </Container>
    </section>
  );
}
