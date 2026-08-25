import Image from "next/image";
import Link from "next/link";

import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import { Container } from "@/components/ui/Container";
import { obterAdminEmail } from "@/lib/env";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const email = obterAdminEmail();

  return (
    <footer className={styles.footer}>
      <Container className={styles.grid}>
        <section className={styles.office} aria-labelledby="footer-office">
          <Image
            className={styles.logo}
            src="/images/logo-mcds.jpeg"
            alt="MCDS Marcondes Advocacia"
            width={188}
            height={152}
          />
          <h2 id="footer-office">MCDS Marcondes Advocacia</h2>
          <p>Atendimento jurídico para brasileiros residentes no exterior.</p>
          <p>Goiânia, Goiás, Brasil</p>
          <p>OAB/GO 26.927</p>
          <div className={styles.contacts}>
            <LinkRastreavel
              href={criarLinkWhatsApp()}
              eventName="whatsapp_footer"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </LinkRastreavel>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
        </section>
        <section aria-labelledby="footer-sites">
          <h2 id="footer-sites">Outros sites</h2>
          <div className={styles.links}>
            <a
              href="https://www.casamentonoexterior.com.br/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>Casamento realizado no exterior</strong>
              <span>Registro e transcrição no Brasil.</span>
            </a>
            <a
              href="https://www.divorcionoexterior.com.br/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>Divórcio realizado no exterior</strong>
              <span>
                Averbação ou homologação para produzir efeitos no Brasil.
              </span>
            </a>
            <Link href="/artigos">
              <strong>Artigos sobre alteração de sobrenome</strong>
              <span>
                Informações para brasileiros com documentos em nomes diferentes.
              </span>
            </Link>
          </div>
        </section>
      </Container>
      <Container className={styles.bottom}>
        <p>Cada situação é analisada individualmente.</p>
        <p>© {new Date().getFullYear()} MCDS Marcondes Advocacia.</p>
      </Container>
    </footer>
  );
}
