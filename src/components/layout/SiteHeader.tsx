"use client";

import Image from "next/image";
import Link from "next/link";
import { MenuIcon } from "lucide-react";

import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import { Container } from "@/components/ui/Container";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/Sheet";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link
          className={styles.logoLink}
          href="/"
          aria-label="MCDS Marcondes Advocacia, página inicial"
        >
          <Image
            className={styles.logo}
            src="/images/logo-mcds.jpeg"
            alt="MCDS Marcondes Advocacia"
            width={157}
            height={127}
            priority
          />
        </Link>
        <div className={styles.desktopActions}>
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
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <button
              className={styles.menuTrigger}
              type="button"
              aria-label="Abrir menu"
            >
              <MenuIcon aria-hidden="true" size={25} strokeWidth={2.25} />
            </button>
          </SheetTrigger>
          <SheetContent className={styles.menuSheet} side="right">
            <SheetHeader className={styles.menuHeader}>
              <Image
                className={styles.menuLogo}
                src="/images/logo-mcds.jpeg"
                alt="MCDS Marcondes Advocacia"
                width={157}
                height={127}
              />
              <SheetTitle>Menu</SheetTitle>
              <SheetDescription>
                Navegue pelo site e fale com o escritório.
              </SheetDescription>
            </SheetHeader>
            <nav className={styles.mobileNavigation} aria-label="Menu lateral">
              <SheetClose asChild>
                <Link href="/">Início</Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href="/artigos">Artigos</Link>
              </SheetClose>
              <a
                href="https://www.casamentonoexterior.com.br/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Casamento no exterior
              </a>
              <a
                href="https://www.divorcionoexterior.com.br/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Divórcio no exterior
              </a>
            </nav>
            <div className={styles.menuContact}>
              <LinkRastreavel
                className={styles.menuCta}
                href={criarLinkWhatsApp()}
                eventName="whatsapp_menu"
                target="_blank"
                rel="noopener noreferrer"
              >
                Analisar minha situação
              </LinkRastreavel>
              <p>
                Atendimento jurídico à distância para brasileiros no exterior.
              </p>
            </div>
          </SheetContent>
        </Sheet>
      </Container>
    </header>
  );
}
