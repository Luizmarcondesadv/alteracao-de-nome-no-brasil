"use client";

import { useEffect, useState } from "react";

import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./WhatsAppFixo.module.css";

export function WhatsAppFixo() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const primeiroBotao = document.querySelector(
      '[data-whatsapp-primary="true"]',
    );

    if (!primeiroBotao) {
      const timer = window.setTimeout(() => setVisivel(true), 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(([entry]) => {
      const saiuPeloTopo =
        !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
      setVisivel(saiuPeloTopo);
    });

    observer.observe(primeiroBotao);
    return () => observer.disconnect();
  }, []);

  return (
    <LinkRastreavel
      className={`${styles.button} ${
        visivel ? styles.buttonVisible : styles.buttonHidden
      }`}
      href={criarLinkWhatsApp()}
      eventName="whatsapp_fixed"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp"
      aria-hidden={!visivel}
      tabIndex={visivel ? 0 : -1}
      title="Conversar pelo WhatsApp"
    >
      <WhatsAppIcon />
      <span className="srOnly">Conversar pelo WhatsApp</span>
    </LinkRastreavel>
  );
}
