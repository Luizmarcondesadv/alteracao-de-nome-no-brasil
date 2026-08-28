import Image from "next/image";
import Link from "next/link";

import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import { Container } from "@/components/ui/Container";
import { GOOGLE_REVIEWS_URL } from "@/lib/constants/site";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./Landing.module.css";

export function HeroPrincipal() {
  return (
    <section className={styles.hero} data-menu-boundary="hero">
      <Container className={styles.heroGrid}>
        <div className={styles.heroContent}>
          <Image
            className={styles.heroLogo}
            src="/images/logo-mcds.webp"
            alt="MCDS Marcondes Advocacia"
            width={157}
            height={127}
            priority
          />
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
            data-whatsapp-primary="true"
            href={criarLinkWhatsApp()}
            eventName="whatsapp_hero"
            target="_blank"
            rel="noopener noreferrer"
          >
            Analisar minha situação no WhatsApp
          </LinkRastreavel>
          <a
            className={styles.googleReview}
            href={GOOGLE_REVIEWS_URL}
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
            src="/images/fotohero.webp"
            alt="Dr. Luiz Fernando Marcondes durante atendimento jurídico"
            width={858}
            height={1287}
            sizes="(min-width: 1024px) 38vw, 1px"
            priority
          />
        </div>
      </Container>
      <Container className={styles.heroDesktopBar}>
        <nav
          className={styles.heroDesktopNavigation}
          aria-label="Navegação principal"
        >
          <Link href="/">Início</Link>
          <Link href="/artigos">Artigos</Link>
          <LinkRastreavel
            className={styles.heroDesktopCta}
            href={criarLinkWhatsApp()}
            eventName="whatsapp_hero_navigation"
            target="_blank"
            rel="noopener noreferrer"
          >
            Analisar minha situação
          </LinkRastreavel>
        </nav>
      </Container>
    </section>
  );
}
