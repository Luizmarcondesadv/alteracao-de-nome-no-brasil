import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./WhatsAppFixo.module.css";

export function WhatsAppFixo() {
  return (
    <LinkRastreavel
      className={styles.button}
      href={criarLinkWhatsApp()}
      eventName="whatsapp_fixed"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp"
      title="Conversar pelo WhatsApp"
    >
      <WhatsAppIcon />
      <span className="srOnly">Conversar pelo WhatsApp</span>
    </LinkRastreavel>
  );
}
