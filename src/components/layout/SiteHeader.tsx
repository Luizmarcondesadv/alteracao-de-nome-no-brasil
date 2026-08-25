import Image from "next/image";
import Link from "next/link";

import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import { Container } from "@/components/ui/Container";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link href="/" aria-label="MCDS Marcondes Advocacia, página inicial">
          <Image
            className={styles.logo}
            src="/images/logo-mcds.jpeg"
            alt="MCDS Marcondes Advocacia"
            width={157}
            height={127}
            priority
          />
        </Link>
        <nav className={styles.navigation} aria-label="Navegação principal">
          <Link href="/">Início</Link>
          <Link href="/artigos">Artigos</Link>
        </nav>
        <LinkRastreavel
          className={styles.cta}
          href={criarLinkWhatsApp()}
          eventName="whatsapp_header"
          target="_blank"
          rel="noopener noreferrer"
        >
          Analisar minha situação
        </LinkRastreavel>
      </Container>
    </header>
  );
}
