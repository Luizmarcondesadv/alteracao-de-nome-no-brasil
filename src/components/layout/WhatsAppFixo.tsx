import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./WhatsAppFixo.module.css";

export function WhatsAppFixo() {
  return (
    <LinkRastreavel
      className={styles.button}
      href={criarLinkWhatsApp()}
      eventName="whatsapp_mobile_fixed"
      target="_blank"
      rel="noopener noreferrer"
    >
      Analisar minha situação
    </LinkRastreavel>
  );
}
