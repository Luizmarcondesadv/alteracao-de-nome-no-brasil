"use client";

import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from "lucide-react";
import { useRef, useState } from "react";

import { LinkRastreavel } from "@/components/analytics/LinkRastreavel";
import { GoogleIcon } from "@/components/icons/BrandIcons";
import { Container } from "@/components/ui/Container";
import { criarLinkWhatsApp } from "@/lib/utils/links";

import styles from "./Landing.module.css";

const feedbacks = [
  {
    nome: "Claudia Peterson",
    texto:
      "Dr. Luiz e um excelente profissional ele fez a mudança do meu sobrenome no Brasil , eu casei com americano e registrei meu casamento no Brasil e mudei todos os meus documentos no Brasil para colocar o sobrenome do meu marido americano, quando divorciamos eu tive que retirar o sobrenome americano do meu ex marido. Pq estava em um processo de inventário no Brasil e foi um caso complicado. E o Dr. Luiz, cuidou de todo o meu processo. Sem ele eu não teria conseguido por causa da distância e da burocracia. Muito obrigado por tudo você e o melhor advogado para nos que moramos no exterior. Você e super profissional. Não tenho palavras para te agradecer. Tenho certeza que você vai continuar ajudando muitos outros casos complicado como o meu.",
    imagem: null,
  },
  {
    nome: "Adriana Nesbit",
    texto:
      "O Senhor Marcondes foi um profissional excelente no processo do meu divórcio com um Americano. Super profissional e discreto na sua conduta, me orientou passo a passo com sabedoria e muito respeito em um dos momentos mais tristes da minha vida. Eu recomendo os seus serviços para todas as pessoas que moram no exterior pois o senhor Marcondes é muito instruído em seus conhecimentos. Muito agradecida pelo seus serviços de honestidade.",
    imagem: "/images/avaliacoes/adrianaNesbit.png",
  },
  {
    nome: "Juliana Dias",
    texto:
      "Luiz Fernando foi excepcional! Prestou um serviço rápido, honesto e de alta qualidade. Além disso, manteve uma comunicação clara e eficiente durante todo o processo, especialmente porque não estou no Brasil, então isso fez toda a diferença. Recomendo muito!",
    imagem: "/images/avaliacoes/juliana-dias.png",
  },
  {
    nome: "Adilson Azevedo",
    texto:
      "Fernando foi um advogado que conheci por referencia , eu procurava um Advogado para resolver meu divorcio no estados unidos e fazer homologacao no brasil, contratei ele e ele resolveu td para mim e foi muito proficonal … meu caso nao foi facil devido minha ex esposa americana ter se mudado para outro estado dentro dos Eua, o doutor fernando fez todo o tramite de documentacao , traducao e assinaturas e tudo que precisou para finalizar a minha homologacao e gracas a deus tudo se resolveu 100% Se alguem procura um advogado proficional recomendo o dotor fernando, um proficional e uma oassoa muito bacana … obrigado Dr Fernando",
    imagem: "/images/avaliacoes/adilson-azevedo.png",
  },
  {
    nome: "Bruno Caser",
    texto:
      "Minha situação era mais complicada porque eu precisava registrar no Brasil um primeiro casamento realizado nos EUA e depois fazer a averbação do divórcio no Brasil. Somente depois desse processo finalizado eu poderia registrar o meu segundo casamento no Brasil. Como sabemos, a burocracia e os trâmites processuais no Brasil são absurdamente ridículos e definitivamente não conseguiria fazer tudo isso sem a ajuda do Dr. Marcondes. Ele conduziu o processo de uma forma muito clara, explicando todas as etapas que deveriam ser feitas e os custos. Advogado muito competente e de profundo conhecimento do assunto e dos trâmites legais. Concluímos o processo hoje com sucesso. Muito obrigado Dr. Marcondes!",
    imagem: "/images/avaliacoes/bruno-caser.png",
  },
];

type Feedback = (typeof feedbacks)[number];

function FeedbackCard({ feedback }: { feedback: Feedback }) {
  const [expandido, setExpandido] = useState(false);

  return (
    <article
      className={`${styles.feedbackCard} ${
        expandido ? styles.feedbackCardExpanded : ""
      }`}
    >
      <header className={styles.feedbackHeader}>
        <div className={styles.feedbackAvatar}>
          {feedback.imagem ? (
            <Image
              src={feedback.imagem}
              alt={`Foto de ${feedback.nome}`}
              width={79}
              height={79}
            />
          ) : (
            <span className={styles.feedbackInitial} aria-hidden="true">
              {feedback.nome.charAt(0)}
            </span>
          )}
          <span className={styles.googleBadge} aria-label="Google">
            <GoogleIcon />
          </span>
        </div>
        <div>
          <strong>{feedback.nome}</strong>
          <div className={styles.feedbackStars} aria-label="Cinco estrelas">
            {Array.from({ length: 5 }, (_, index) => (
              <StarIcon aria-hidden="true" key={index} size={15} />
            ))}
          </div>
        </div>
      </header>
      <blockquote className={styles.feedbackQuote}>
        <p>{feedback.texto}</p>
      </blockquote>
      <button
        className={styles.feedbackReadMore}
        type="button"
        aria-expanded={expandido}
        onClick={() => setExpandido((estadoAtual) => !estadoAtual)}
      >
        {expandido ? "Mostrar menos" : "Ler mais"}
      </button>
      <footer>Avaliação publicada no Google</footer>
    </article>
  );
}

export function Feedbacks() {
  const carrosselRef = useRef<HTMLDivElement>(null);

  function rolarFeedbacks(direcao: -1 | 1) {
    const carrossel = carrosselRef.current;
    if (!carrossel) return;

    const primeiroCard = carrossel.firstElementChild as HTMLElement | null;
    const deslocamento =
      (primeiroCard?.offsetWidth ?? carrossel.clientWidth) + 16;
    carrossel.scrollBy({ left: direcao * deslocamento, behavior: "smooth" });
  }

  return (
    <section className={styles.darkSection}>
      <Container>
        <div className={styles.feedbackHeading}>
          <h2 className={styles.feedbackTitle}>
            Brasileiros no exterior contam como foi o atendimento
          </h2>
          <div className={styles.carouselControls}>
            <button
              type="button"
              aria-label="Ver avaliações anteriores"
              onClick={() => rolarFeedbacks(-1)}
            >
              <ChevronLeftIcon aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Ver próximas avaliações"
              onClick={() => rolarFeedbacks(1)}
            >
              <ChevronRightIcon aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className={styles.feedbackScroller} ref={carrosselRef}>
          {feedbacks.map((feedback) => (
            <FeedbackCard feedback={feedback} key={feedback.nome} />
          ))}
        </div>
        <p className={styles.feedbackDisclaimer}>
          Cada caso possui documentos, exigências e procedimentos próprios. Os
          relatos apresentam experiências individuais.
        </p>
        <LinkRastreavel
          className={styles.primaryCta}
          href={criarLinkWhatsApp()}
          eventName="whatsapp_feedbacks"
          target="_blank"
          rel="noopener noreferrer"
        >
          Falar com o advogado sobre minha situação
        </LinkRastreavel>
      </Container>
    </section>
  );
}
