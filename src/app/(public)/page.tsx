import { AlteracaoCartorio } from "@/components/landing/AlteracaoCartorio";
import { ApresentacaoAdvogado } from "@/components/landing/ApresentacaoAdvogado";
import { AtendimentoDistancia } from "@/components/landing/AtendimentoDistancia";
import { ChamadaFinal } from "@/components/landing/ChamadaFinal";
import { ComoFunciona } from "@/components/landing/ComoFunciona";
import { ComparativoRegularizacao } from "@/components/landing/ComparativoRegularizacao";
import { Consequencias } from "@/components/landing/Consequencias";
import { Feedbacks } from "@/components/landing/Feedbacks";
import { HeroPrincipal } from "@/components/landing/HeroPrincipal";
import { MudancaNaoAutomatica } from "@/components/landing/MudancaNaoAutomatica";
import { PerguntasFrequentes } from "@/components/landing/PerguntasFrequentes";
import { ServicosRelacionados } from "@/components/landing/ServicosRelacionados";
import { SituacoesSobrenome } from "@/components/landing/SituacoesSobrenome";
import { UltimosArtigos } from "@/components/landing/UltimosArtigos";
import { SITE_ALTERNATE_NAME, SITE_NAME, SITE_URL } from "@/lib/constants/site";
import { buscarArtigosPublicados } from "@/services/artigos/consultasPublicas";

export const revalidate = 60;

export default async function HomePage() {
  const { artigos } = await buscarArtigosPublicados(1, 3);
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAME,
    url: `${SITE_URL}/`,
  };
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/logo-mcds.jpeg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Goiânia",
      addressRegion: "GO",
      addressCountry: "BR",
    },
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
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HeroPrincipal />
      <Consequencias />
      <MudancaNaoAutomatica />
      <ComparativoRegularizacao />
      <SituacoesSobrenome />
      <AlteracaoCartorio />
      <ServicosRelacionados />
      <AtendimentoDistancia />
      <ComoFunciona />
      <Feedbacks />
      <ApresentacaoAdvogado />
      <PerguntasFrequentes />
      <UltimosArtigos artigos={artigos} />
      <ChamadaFinal />
    </>
  );
}
