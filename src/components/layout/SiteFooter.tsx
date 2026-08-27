import Link from "next/link";
import { ArrowUpRightIcon, MailIcon, MapPinIcon, StarIcon } from "lucide-react";

import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import {
  FacebookIcon,
  GoogleIcon,
  InstagramIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/icons/BrandIcons";
import { Container } from "@/components/ui/Container";
import {
  ADVOGADO_OAB,
  CASAMENTO_EXTERIOR_URL,
  CONTACT_EMAIL,
  DIVORCIO_EXTERIOR_URL,
  FACEBOOK_URL,
  GOOGLE_REVIEWS_URL,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  YOUTUBE_URL,
} from "@/lib/constants/site";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer} id="contato">
      <Container>
        <div className={styles.grid}>
          <section className={styles.brand} aria-labelledby="footer-office">
            <h2 id="footer-office">MCDS Marcondes Advocacia</h2>
            <p>
              Atendimento jurídico para brasileiros residentes no exterior, com
              condução à distância e acompanhamento individualizado.
            </p>
            <strong>{ADVOGADO_OAB}</strong>
          </section>

          <nav
            className={styles.navigation}
            aria-labelledby="footer-navigation"
          >
            <h2 id="footer-navigation">Navegação</h2>
            <Link href="/">Início</Link>
            <Link href="/artigos">Artigos</Link>
            <a
              href={CASAMENTO_EXTERIOR_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Casamento no exterior
              <ArrowUpRightIcon aria-hidden="true" size={15} />
            </a>
            <a
              href={DIVORCIO_EXTERIOR_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Divórcio no exterior
              <ArrowUpRightIcon aria-hidden="true" size={15} />
            </a>
          </nav>

          <section className={styles.contact} aria-labelledby="footer-contact">
            <h2 id="footer-contact">Atendimento</h2>
            <a href={`mailto:${CONTACT_EMAIL}`}>
              <MailIcon aria-hidden="true" size={19} />
              <span>{CONTACT_EMAIL}</span>
            </a>
            <LinkRastreavel
              href={criarLinkWhatsApp()}
              eventName="whatsapp_footer"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
            </LinkRastreavel>
            <p>
              <MapPinIcon aria-hidden="true" size={19} />
              <span>Goiânia, Goiás, Brasil</span>
            </p>
          </section>

          <section className={styles.social} aria-labelledby="footer-social">
            <h2 id="footer-social">Conecte-se</h2>
            <div className={styles.socialLinks}>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de Luiz Fernando Marcondes"
                title="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Luiz Fernando Marcondes"
                title="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube de Luiz Fernando Marcondes"
                title="YouTube"
              >
                <YouTubeIcon />
              </a>
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Avaliações no Google"
                title="Avaliações no Google"
              >
                <GoogleIcon />
              </a>
              <LinkRastreavel
                href={criarLinkWhatsApp()}
                eventName="whatsapp_footer_social"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <WhatsAppIcon />
              </LinkRastreavel>
            </div>
            <a
              className={styles.reviewLink}
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                {Array.from({ length: 5 }, (_, index) => (
                  <StarIcon aria-hidden="true" key={index} size={14} />
                ))}
              </span>
              Avaliação 5.0 no Google
            </a>
          </section>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} MCDS Marcondes Advocacia.</p>
          <p>
            Cada situação é analisada individualmente. As informações deste site
            não substituem orientação jurídica específica.
          </p>
        </div>
      </Container>
    </footer>
  );
}
