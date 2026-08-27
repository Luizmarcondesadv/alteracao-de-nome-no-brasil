"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { JSONContent } from "@tiptap/core";

import { salvarArtigoAction } from "@/app/admin/(painel)/artigos/actions";
import { EditorTiptap } from "@/components/admin/EditorTiptap";
import { StatusArtigoBadge } from "@/components/admin/StatusArtigoBadge";
import { UploadImagem } from "@/components/admin/UploadImagem";
import { SITE_URL } from "@/lib/constants/site";
import {
  artigoEstaDisponivelPublicamente,
  conteudoPossuiTexto,
} from "@/lib/utils/artigos";
import { gerarSlug } from "@/lib/utils/gerarSlug";
import type { Artigo, StatusArtigo } from "@/types/artigo";

import styles from "./FormularioArtigo.module.css";

const CONTEUDO_VAZIO: JSONContent = {
  type: "doc",
  content: [{ type: "paragraph" }],
};

interface EstadoFormulario {
  id?: string;
  titulo: string;
  slug: string;
  resumo: string;
  conteudo: JSONContent;
  imagemCapa: string | null;
  imagemCapaAlt: string;
  imagemOg: string | null;
  categoria: string;
  autor: string;
  oabAutor: string;
  seoTitle: string;
  seoDescription: string;
  seoCanonical: string;
  palavraChavePrincipal: string;
  status: StatusArtigo;
  dataPublicacao: string;
}

interface FormularioArtigoProps {
  artigo?: Artigo;
}

function formatarParaInput(data: string | null): string {
  if (!data) return "";
  const partes = new Intl.DateTimeFormat("sv-SE", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "America/Sao_Paulo",
  }).formatToParts(new Date(data));
  const obter = (tipo: Intl.DateTimeFormatPartTypes) =>
    partes.find((parte) => parte.type === tipo)?.value ?? "";
  return `${obter("year")}-${obter("month")}-${obter("day")}T${obter("hour")}:${obter("minute")}`;
}

function criarEstadoInicial(artigo?: Artigo): EstadoFormulario {
  const status =
    artigo?.status === "programado" && artigoEstaDisponivelPublicamente(artigo)
      ? "publicado"
      : (artigo?.status ?? "rascunho");

  return {
    id: artigo?.id,
    titulo: artigo?.titulo ?? "",
    slug: artigo?.slug ?? "",
    resumo: artigo?.resumo ?? "",
    conteudo: artigo?.conteudo ?? CONTEUDO_VAZIO,
    imagemCapa: artigo?.imagemCapa ?? null,
    imagemCapaAlt: artigo?.imagemCapaAlt ?? "",
    imagemOg: artigo?.imagemOg ?? null,
    categoria: artigo?.categoria ?? "",
    autor: artigo?.autor ?? "Dr. Luiz Fernando Marcondes",
    oabAutor: artigo?.oabAutor ?? "OAB/GO 26.927",
    seoTitle: artigo?.seoTitle ?? "",
    seoDescription: artigo?.seoDescription ?? "",
    seoCanonical: artigo?.seoCanonical ?? "",
    palavraChavePrincipal: artigo?.palavraChavePrincipal ?? "",
    status,
    dataPublicacao: formatarParaInput(artigo?.dataPublicacao ?? null),
  };
}

export function FormularioArtigo({ artigo }: FormularioArtigoProps) {
  const router = useRouter();
  const [formulario, setFormulario] = useState(() =>
    criarEstadoInicial(artigo),
  );
  const [slugFoiEditado, setSlugFoiEditado] = useState(Boolean(artigo));
  const [estado, setEstado] = useState<"idle" | "saving">("idle");
  const [mensagem, setMensagem] = useState("");
  const [houveErro, setHouveErro] = useState(false);
  const [temAlteracoes, setTemAlteracoes] = useState(false);

  useEffect(() => {
    function confirmarSaida(event: BeforeUnloadEvent) {
      if (!temAlteracoes) return;
      event.preventDefault();
    }

    window.addEventListener("beforeunload", confirmarSaida);
    return () => window.removeEventListener("beforeunload", confirmarSaida);
  }, [temAlteracoes]);

  function atualizarCampo<K extends keyof EstadoFormulario>(
    campo: K,
    valor: EstadoFormulario[K],
  ) {
    setFormulario((atual) => ({ ...atual, [campo]: valor }));
    setTemAlteracoes(true);
    setMensagem("");
  }

  function atualizarTitulo(titulo: string) {
    setFormulario((atual) => ({
      ...atual,
      titulo,
      slug: slugFoiEditado ? atual.slug : gerarSlug(titulo),
    }));
    setTemAlteracoes(true);
    setMensagem("");
  }

  async function salvar(status: StatusArtigo) {
    setEstado("saving");
    setHouveErro(false);
    setMensagem(
      status === "publicado"
        ? "Publicando..."
        : status === "programado"
          ? "Programando..."
          : "Salvando...",
    );

    const dataPublicacao = formulario.dataPublicacao
      ? new Date(`${formulario.dataPublicacao}:00-03:00`).toISOString()
      : null;
    try {
      const resultado = await salvarArtigoAction(
        JSON.stringify({
          ...formulario,
          status,
          dataPublicacao,
          categoria: formulario.categoria || null,
          oabAutor: formulario.oabAutor || null,
          seoTitle: formulario.seoTitle || null,
          seoDescription: formulario.seoDescription || null,
          seoCanonical: formulario.seoCanonical || null,
          palavraChavePrincipal: formulario.palavraChavePrincipal || null,
        }),
      );

      setMensagem(resultado.mensagem);
      setHouveErro(!resultado.sucesso);

      if (!resultado.sucesso || !resultado.dados) return;

      const artigoSalvo = resultado.dados.artigo;
      setFormulario(criarEstadoInicial(artigoSalvo));
      setSlugFoiEditado(true);
      setTemAlteracoes(false);

      if (!artigo) {
        router.replace(`/admin/artigos/${artigoSalvo.id}`);
      }
      router.refresh();
    } catch {
      setMensagem("Não foi possível salvar o artigo. Tente novamente.");
      setHouveErro(true);
    } finally {
      setEstado("idle");
    }
  }

  const itensPublicacao = [
    { label: "Título definido", pronto: Boolean(formulario.titulo.trim()) },
    { label: "URL amigável definida", pronto: Boolean(formulario.slug.trim()) },
    { label: "Resumo preenchido", pronto: Boolean(formulario.resumo.trim()) },
    {
      label: "Conteúdo escrito",
      pronto: conteudoPossuiTexto(formulario.conteudo),
    },
    {
      label: "Capa acessível",
      pronto:
        !formulario.imagemCapa || Boolean(formulario.imagemCapaAlt.trim()),
    },
    {
      label: "Título para busca definido",
      pronto: Boolean((formulario.seoTitle || formulario.titulo).trim()),
    },
    {
      label: "Descrição para busca definida",
      pronto: Boolean((formulario.seoDescription || formulario.resumo).trim()),
    },
    {
      label: "Imagem específica para compartilhamento",
      pronto: Boolean(formulario.imagemOg || formulario.imagemCapa),
    },
  ];
  const imagemSocialEfetiva =
    formulario.imagemOg || formulario.imagemCapa || "/opengraph-image";
  const origemImagemSocial = formulario.imagemOg
    ? "Imagem social personalizada"
    : formulario.imagemCapa
      ? "Imagem de capa usada como alternativa"
      : "Imagem institucional padrão";

  return (
    <div className={styles.formPage}>
      <header className={styles.formHeader}>
        <div>
          <p>{artigo ? "EDIÇÃO" : "NOVO CONTEÚDO"}</p>
          <h1>
            {artigo ? artigo.titulo || "Artigo sem título" : "Novo artigo"}
          </h1>
          {artigo ? (
            <StatusArtigoBadge
              artigo={{ ...artigo, status: formulario.status }}
            />
          ) : null}
        </div>
        <div className={styles.headerActions}>
          <span
            className={styles.saveState}
            data-dirty={temAlteracoes ? "true" : "false"}
          >
            {temAlteracoes ? "Alterações não salvas" : "Tudo salvo"}
          </span>
          {formulario.id ? (
            <Link
              href={`/admin/artigos/${formulario.id}/preview`}
              target="_blank"
            >
              Preview
            </Link>
          ) : (
            <span title="Salve o rascunho antes de abrir o preview">
              Preview após salvar
            </span>
          )}
          <button
            type="button"
            onClick={() => salvar(formulario.status)}
            disabled={estado !== "idle"}
          >
            Salvar alterações
          </button>
        </div>
      </header>

      <div className={styles.editorLayout}>
        <div className={styles.mainColumn}>
          <section className={styles.panel}>
            <label htmlFor="titulo">Título</label>
            <input
              id="titulo"
              className={styles.titleInput}
              value={formulario.titulo}
              onChange={(event) => atualizarTitulo(event.target.value)}
              maxLength={180}
              placeholder="Título claro e específico do artigo"
            />
            <span className={styles.counter}>
              {formulario.titulo.length}/180
            </span>
            <label htmlFor="slug">URL do artigo</label>
            <div className={styles.slugInput}>
              <span>/artigos/</span>
              <input
                id="slug"
                value={formulario.slug}
                onChange={(event) => {
                  setSlugFoiEditado(true);
                  atualizarCampo("slug", gerarSlug(event.target.value));
                }}
                maxLength={180}
                placeholder="url-do-artigo"
              />
            </div>
            <p className={styles.fieldHint}>
              Depois da publicação, altere a URL apenas quando necessário. A URL
              antiga será redirecionada automaticamente.
            </p>
            <label htmlFor="resumo">Resumo</label>
            <textarea
              id="resumo"
              value={formulario.resumo}
              onChange={(event) => atualizarCampo("resumo", event.target.value)}
              maxLength={500}
              rows={4}
              placeholder="Resposta curta que aparecerá na listagem e na abertura do artigo."
            />
            <span className={styles.counter}>
              {formulario.resumo.length}/500
            </span>
          </section>

          <section className={styles.panel}>
            <div className={styles.panelHeading}>
              <div>
                <h2>Conteúdo</h2>
                <p>
                  Use a barra para formatar, inserir imagens e incorporar vídeos
                  do YouTube.
                </p>
              </div>
            </div>
            <EditorTiptap
              conteudo={formulario.conteudo}
              onChange={(conteudo) => atualizarCampo("conteudo", conteudo)}
            />
          </section>

          <section className={styles.panel}>
            <div className={styles.panelHeading}>
              <div>
                <h2>SEO</h2>
                <p>
                  Os campos vazios usam automaticamente o título, o resumo e a
                  URL do artigo.
                </p>
              </div>
            </div>
            <div className={styles.fieldGrid}>
              <div>
                <label htmlFor="seo-title">Título SEO</label>
                <input
                  id="seo-title"
                  value={formulario.seoTitle}
                  onChange={(event) =>
                    atualizarCampo("seoTitle", event.target.value)
                  }
                  placeholder={formulario.titulo || "Título do artigo"}
                  maxLength={70}
                />
                <span className={styles.counter}>
                  {formulario.seoTitle.length}/70 caracteres · recomendado:
                  45–65
                </span>
              </div>
              <div>
                <label htmlFor="keyword">Palavra-chave principal</label>
                <input
                  id="keyword"
                  value={formulario.palavraChavePrincipal}
                  onChange={(event) =>
                    atualizarCampo("palavraChavePrincipal", event.target.value)
                  }
                  placeholder="Campo editorial interno"
                />
                <span className={styles.fieldHint}>
                  Use como guia para título, resumo e conteúdo. Este campo não
                  garante posicionamento nos buscadores.
                </span>
              </div>
            </div>
            <label htmlFor="seo-description">Meta description</label>
            <textarea
              id="seo-description"
              value={formulario.seoDescription}
              onChange={(event) =>
                atualizarCampo("seoDescription", event.target.value)
              }
              placeholder={
                formulario.resumo || "Descrição do resultado no Google"
              }
              rows={3}
              maxLength={170}
            />
            <span className={styles.counter}>
              {formulario.seoDescription.length}/170 caracteres · recomendado:
              130–160
            </span>
            <label htmlFor="canonical">Canonical avançado</label>
            <input
              id="canonical"
              type="url"
              value={formulario.seoCanonical}
              onChange={(event) =>
                atualizarCampo("seoCanonical", event.target.value)
              }
              placeholder={`${SITE_URL}/artigos/${formulario.slug || "url-do-artigo"}`}
            />
            <span className={styles.fieldHint}>
              Deixe vazio na maioria dos casos. Preencha apenas quando este
              conteúdo também existir em outra URL principal.
            </span>
            <div className={styles.googlePreview}>
              <span>alteracaodenomenobrasil.com.br › artigos</span>
              <strong>
                {formulario.seoTitle || formulario.titulo || "Título do artigo"}
              </strong>
              <p>
                {formulario.seoDescription ||
                  formulario.resumo ||
                  "A descrição do artigo aparecerá aqui."}
              </p>
            </div>
          </section>
        </div>

        <aside className={styles.sideColumn}>
          <section className={styles.panel}>
            <h2>Publicação</h2>
            <div className={styles.publishActions}>
              <button
                className={styles.draftButton}
                type="button"
                onClick={() => salvar("rascunho")}
                disabled={estado !== "idle"}
              >
                Salvar como rascunho
              </button>
              <label htmlFor="publish-date">
                Data e horário para programar
              </label>
              <input
                id="publish-date"
                type="datetime-local"
                value={formulario.dataPublicacao}
                onChange={(event) =>
                  atualizarCampo("dataPublicacao", event.target.value)
                }
              />
              <p className={styles.fieldHint}>Horário de Brasília.</p>
              <button
                className={styles.scheduleButton}
                type="button"
                onClick={() => salvar("programado")}
                disabled={estado !== "idle"}
              >
                Programar
              </button>
              <button
                className={styles.publishButton}
                type="button"
                onClick={() => salvar("publicado")}
                disabled={estado !== "idle"}
              >
                Publicar agora
              </button>
            </div>
            {mensagem ? (
              <p
                className={
                  houveErro ? styles.errorMessage : styles.successMessage
                }
                role="status"
              >
                {mensagem}
              </p>
            ) : null}
            <div className={styles.publishChecklist}>
              <strong>Revisão antes de publicar</strong>
              <ul>
                {itensPublicacao.map((item) => (
                  <li
                    data-ready={item.pronto ? "true" : "false"}
                    key={item.label}
                  >
                    <span aria-hidden="true">{item.pronto ? "✓" : "○"}</span>
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className={styles.panel}>
            <h2>Imagem de capa</h2>
            <p className={styles.fieldHint}>
              Recomendada: 1600 × 900, com o assunto principal próximo ao centro
              da imagem.
            </p>
            {formulario.imagemCapa ? (
              <Image
                className={styles.imagePreview}
                src={formulario.imagemCapa}
                alt="Prévia da imagem de capa"
                width={640}
                height={400}
              />
            ) : null}
            <UploadImagem
              label={
                formulario.imagemCapa
                  ? "Substituir imagem"
                  : "Enviar imagem de capa"
              }
              onUpload={(url) => atualizarCampo("imagemCapa", url)}
            />
            {formulario.imagemCapa ? (
              <button
                className={styles.removeImage}
                type="button"
                onClick={() => atualizarCampo("imagemCapa", null)}
              >
                Remover imagem
              </button>
            ) : null}
            <label htmlFor="cover-alt">Texto alternativo</label>
            <textarea
              id="cover-alt"
              rows={3}
              value={formulario.imagemCapaAlt}
              onChange={(event) =>
                atualizarCampo("imagemCapaAlt", event.target.value)
              }
              maxLength={300}
              placeholder="Descreva o que aparece na imagem"
            />
          </section>

          <section className={styles.panel}>
            <h2>Imagem social</h2>
            <p className={styles.fieldHint}>
              Recomendada: 1200 × 630, formato WEBP ou AVIF. A prioridade é:
              imagem social, capa e, por último, a arte institucional padrão.
            </p>
            <div className={styles.socialPreview}>
              <Image
                className={styles.imagePreview}
                src={imagemSocialEfetiva}
                alt="Prévia da imagem usada ao compartilhar o artigo"
                width={600}
                height={315}
                unoptimized={imagemSocialEfetiva === "/opengraph-image"}
              />
              <span>{origemImagemSocial}</span>
            </div>
            <UploadImagem
              label={
                formulario.imagemOg
                  ? "Substituir imagem social"
                  : "Enviar imagem social"
              }
              onUpload={(url) => atualizarCampo("imagemOg", url)}
            />
            {formulario.imagemOg ? (
              <button
                className={styles.removeImage}
                type="button"
                onClick={() => atualizarCampo("imagemOg", null)}
              >
                Remover imagem
              </button>
            ) : null}
            <p className={styles.fieldHint}>
              O texto alternativo usado nas redes será o da capa; sem capa, será
              usado o título do artigo.
            </p>
          </section>

          <section className={styles.panel}>
            <h2>Dados editoriais</h2>
            <label htmlFor="category">Categoria</label>
            <input
              id="category"
              list="article-categories"
              value={formulario.categoria}
              onChange={(event) =>
                atualizarCampo("categoria", event.target.value)
              }
              placeholder="Ex.: Documentos"
            />
            <datalist id="article-categories">
              <option value="Alteração de sobrenome" />
              <option value="Documentos brasileiros" />
              <option value="Casamento no exterior" />
              <option value="Divórcio no exterior" />
              <option value="Registro Civil" />
            </datalist>
            <label htmlFor="author">Autor</label>
            <input
              id="author"
              value={formulario.autor}
              onChange={(event) => atualizarCampo("autor", event.target.value)}
            />
            <label htmlFor="author-oab">Identificação profissional</label>
            <input
              id="author-oab"
              value={formulario.oabAutor}
              onChange={(event) =>
                atualizarCampo("oabAutor", event.target.value)
              }
            />
          </section>
        </aside>
      </div>
    </div>
  );
}
