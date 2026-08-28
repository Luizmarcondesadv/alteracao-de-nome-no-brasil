import { AlteracaoCartorio } from "@/components/landing/AlteracaoCartorio";
import { ApresentacaoAdvogado } from "@/components/landing/ApresentacaoAdvogado";
import { AtendimentoDistancia } from "@/components/landing/AtendimentoDistancia";
import { ChamadaFinal } from "@/components/landing/ChamadaFinal";
import { ComoFunciona } from "@/components/landing/ComoFunciona";
import { ComparativoRegularizacao } from "@/components/landing/ComparativoRegularizacao";
import { Consequencias } from "@/components/landing/Consequencias";
import { DecisaoJudicialExterior } from "@/components/landing/DecisaoJudicialExterior";
import { Feedbacks } from "@/components/landing/Feedbacks";
import { HeroPrincipal } from "@/components/landing/HeroPrincipal";
import { MudancaNaoAutomatica } from "@/components/landing/MudancaNaoAutomatica";
import {
  PerguntasFrequentes,
  perguntasFrequentes,
} from "@/components/landing/PerguntasFrequentes";
import { ServicosRelacionados } from "@/components/landing/ServicosRelacionados";
import { SituacoesSobrenome } from "@/components/landing/SituacoesSobrenome";
import { UltimosArtigos } from "@/components/landing/UltimosArtigos";
import {
  ADVOGADO_NOME,
  ADVOGADO_OAB,
  CONTACT_EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  SITE_ALTERNATE_NAME,
  SITE_NAME,
  SITE_URL,
  YOUTUBE_URL,
} from "@/lib/constants/site";
import { buscarArtigosPublicados } from "@/services/artigos/consultasPublicas";

export const revalidate = 60;

export default async function HomePage() {
  const paginaArtigos = await buscarArtigosPublicados(1, 9);
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAME,
    url: `${SITE_URL}/`,
    inLanguage: "pt-BR",
    publisher: { "@id": `${SITE_URL}/#escritorio` },
  };
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": ["LegalService", "Organization"],
    "@id": `${SITE_URL}/#escritorio`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/logo-mcds.webp`,
      caption: SITE_NAME,
    },
    image: `${SITE_URL}/images/fotoadv.webp`,
    email: CONTACT_EMAIL,
    sameAs: [FACEBOOK_URL, INSTAGRAM_URL, YOUTUBE_URL],
    areaServed: ["BR", "US", "PT"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Goiânia",
      addressRegion: "GO",
      addressCountry: "BR",
    },
  };
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#advogado`,
    name: ADVOGADO_NOME.replace(/^Dr\.\s+/u, ""),
    honorificPrefix: "Dr.",
    jobTitle: "Advogado",
    identifier: ADVOGADO_OAB,
    image: `${SITE_URL}/images/fotoadv.webp`,
    url: `${SITE_URL}/#advogado`,
    sameAs: [FACEBOOK_URL, INSTAGRAM_URL, YOUTUBE_URL],
    worksFor: { "@id": `${SITE_URL}/#escritorio` },
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: perguntasFrequentes.map((item) => ({
      "@type": "Question",
      name: item.pergunta,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.resposta,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HeroPrincipal />
      <Consequencias />
      <MudancaNaoAutomatica />
      <AlteracaoCartorio />
      <DecisaoJudicialExterior />
      <ComparativoRegularizacao />
      <SituacoesSobrenome />
      <ServicosRelacionados />
      <AtendimentoDistancia />
      <ComoFunciona />
      <Feedbacks />
      <ApresentacaoAdvogado />
      <PerguntasFrequentes />
      {paginaArtigos.totalArtigos >= 3 ? (
        <UltimosArtigos artigos={paginaArtigos.artigos} />
      ) : null}
      <ChamadaFinal />
    </>
  );
}
