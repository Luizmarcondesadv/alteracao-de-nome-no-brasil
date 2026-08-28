"use client";

import Link from "next/link";
import { MenuIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/Sheet";
import {
  CASAMENTO_EXTERIOR_URL,
  DIVORCIO_EXTERIOR_URL,
} from "@/lib/constants/site";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./MenuFlutuante.module.css";

export function MenuFlutuante() {
  const pathname = usePathname();
  const [visivel, setVisivel] = useState(true);

  useEffect(() => {
    const hero = document.querySelector('[data-menu-boundary="hero"]');

    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisivel(entry.isIntersecting),
      { threshold: 0 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (pathname === "/artigos" || pathname.startsWith("/artigos/")) {
    return null;
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          className={`${styles.trigger} ${
            visivel ? styles.triggerVisible : styles.triggerHidden
          }`}
          type="button"
          aria-label="Abrir menu"
          aria-hidden={!visivel}
          disabled={!visivel}
          tabIndex={visivel ? 0 : -1}
          title="Abrir menu"
        >
          <MenuIcon aria-hidden="true" size={30} strokeWidth={2.4} />
        </button>
      </SheetTrigger>
      <SheetContent className={styles.sheet} side="right">
        <SheetHeader className={styles.header}>
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription>
            Navegue pelo site e fale com o escritório.
          </SheetDescription>
        </SheetHeader>
        <nav className={styles.navigation} aria-label="Menu principal">
          <SheetClose asChild>
            <Link href="/">Início</Link>
          </SheetClose>
          <SheetClose asChild>
            <Link href="/artigos">Artigos</Link>
          </SheetClose>
          <SheetClose asChild>
            <a
              href={CASAMENTO_EXTERIOR_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Casamento no exterior
            </a>
          </SheetClose>
          <SheetClose asChild>
            <a
              href={DIVORCIO_EXTERIOR_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Divórcio no exterior
            </a>
          </SheetClose>
        </nav>
        <div className={styles.contact}>
          <LinkRastreavel
            className={styles.cta}
            href={criarLinkWhatsApp()}
            eventName="whatsapp_menu"
            target="_blank"
            rel="noopener noreferrer"
          >
            Analisar minha situação
          </LinkRastreavel>
          <p>Atendimento jurídico à distância para brasileiros no exterior.</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
