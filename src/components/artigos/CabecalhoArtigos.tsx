import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/Container";

import styles from "./CabecalhoArtigos.module.css";

export function CabecalhoArtigos() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link
          className={styles.logoLink}
          href="/"
          aria-label="MCDS Marcondes Advocacia — página inicial"
        >
          <Image
            src="/images/logo-mcds.webp"
            alt="MCDS Marcondes Advocacia"
            width={105}
            height={85}
            priority
          />
        </Link>
        <nav className={styles.navigation} aria-label="Navegação dos artigos">
          <Link href="/">Início</Link>
          <Link href="/artigos">Artigos</Link>
        </nav>
      </Container>
    </header>
  );
}
