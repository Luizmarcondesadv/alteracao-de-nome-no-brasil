"use server";

import { randomUUID } from "node:crypto";

import { revalidatePath, revalidateTag } from "next/cache";

import { exigirAdministrador } from "@/lib/auth/admin";
import { ARTIGOS_BUCKET, MAX_UPLOAD_SIZE } from "@/lib/constants/site";
import {
  artigoEstaDisponivelPublicamente,
  conteudoPossuiImagemSemAlt,
  conteudoPossuiTexto,
  mapearArtigoDoBanco,
} from "@/lib/utils/artigos";
import { gerarSlug } from "@/lib/utils/gerarSlug";
import { artigoSchema } from "@/lib/validators/artigo";
import type { Artigo, ArtigoBanco, StatusArtigo } from "@/types/artigo";

interface ResultadoAcao<T = undefined> {
  sucesso: boolean;
  mensagem: string;
  dados?: T;
}

const MIME_EXTENSOES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

async function arquivoPossuiAssinaturaValida(
  arquivo: File,
  mime: string,
): Promise<boolean> {
  const bytes = new Uint8Array(await arquivo.slice(0, 32).arrayBuffer());
  const corresponde = (...assinatura: number[]) =>
    assinatura.every((byte, indice) => bytes[indice] === byte);

  if (mime === "image/jpeg") return corresponde(0xff, 0xd8, 0xff);
  if (mime === "image/png") {
    return corresponde(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a);
  }
  if (mime === "image/webp") {
    return (
      String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
    );
  }
  if (mime === "image/avif") {
    const cabecalho = String.fromCharCode(...bytes);
    return cabecalho.includes("ftyp") && /avif|avis/u.test(cabecalho);
  }

  return false;
}

function revalidarConteudo(slug?: string) {
  revalidateTag("artigos", "max");
  revalidatePath("/");
  revalidatePath("/artigos");
  revalidatePath("/sitemap.xml");
  revalidatePath("/feed.xml");
  revalidatePath("/admin");
  revalidatePath("/admin/artigos");

  if (slug) {
    revalidatePath(`/artigos/${slug}`);
  }
}

function validarCamposParaPublicacao(artigo: {
  titulo: string;
  resumo: string;
  conteudo: Artigo["conteudo"];
  imagemCapa: string | null;
  imagemCapaAlt: string;
}): string | null {
  if (!artigo.titulo.trim())
    return "Informe o título antes de publicar ou programar.";
  if (!artigo.resumo.trim())
    return "Informe o resumo antes de publicar ou programar.";
  if (!conteudoPossuiTexto(artigo.conteudo)) {
    return "Escreva o conteúdo antes de publicar ou programar.";
  }
  if (artigo.imagemCapa && !artigo.imagemCapaAlt.trim()) {
    return "Informe o texto alternativo da imagem de capa.";
  }
  if (conteudoPossuiImagemSemAlt(artigo.conteudo)) {
    return "Preencha o texto alternativo de todas as imagens do conteúdo.";
  }
  return null;
}

export async function salvarArtigoAction(
  inputSerializado: string,
): Promise<ResultadoAcao<{ artigo: Artigo }>> {
  const { usuario, supabase } = await exigirAdministrador();
  let input: unknown;

  try {
    input = JSON.parse(inputSerializado) as unknown;
  } catch {
    return {
      sucesso: false,
      mensagem: "Os dados do artigo não puderam ser processados.",
    };
  }

  const validacao = artigoSchema.safeParse(input);

  if (!validacao.success) {
    return {
      sucesso: false,
      mensagem:
        validacao.error.issues[0]?.message ?? "Revise os campos do artigo.",
    };
  }

  const dados = validacao.data;
  const conteudoValidado = dados.conteudo as Artigo["conteudo"];
  const id = dados.id ?? randomUUID();
  const slug =
    dados.slug || gerarSlug(dados.titulo) || `rascunho-${id.slice(0, 8)}`;
  const erroPublicacao =
    dados.status === "rascunho"
      ? null
      : validarCamposParaPublicacao({
          titulo: dados.titulo,
          resumo: dados.resumo,
          conteudo: conteudoValidado,
          imagemCapa: dados.imagemCapa,
          imagemCapaAlt: dados.imagemCapaAlt,
        });

  if (erroPublicacao) {
    return { sucesso: false, mensagem: erroPublicacao };
  }

  let dataPublicacao: string | null = null;

  const { data: artigoAtualData, error: artigoAtualError } = dados.id
    ? await supabase
        .from("artigos")
        .select("*")
        .eq("id", dados.id)
        .maybeSingle()
    : { data: null, error: null };

  if (artigoAtualError) {
    return {
      sucesso: false,
      mensagem: "Não foi possível validar o artigo atual.",
    };
  }

  const artigoAtual = artigoAtualData
    ? mapearArtigoDoBanco(artigoAtualData as ArtigoBanco)
    : null;

  if (dados.status === "programado") {
    const horarioEscolhido = dados.dataPublicacao
      ? new Date(dados.dataPublicacao).getTime()
      : Number.NaN;
    const mantendoAgendamentoJaEfetivado =
      artigoAtual?.status === "programado" &&
      artigoAtual.dataPublicacao != null &&
      new Date(artigoAtual.dataPublicacao).getTime() === horarioEscolhido &&
      horarioEscolhido <= Date.now();

    if (
      !dados.dataPublicacao ||
      (!mantendoAgendamentoJaEfetivado && horarioEscolhido <= Date.now())
    ) {
      return {
        sucesso: false,
        mensagem: "Escolha uma data futura para programar o artigo.",
      };
    }
    dataPublicacao = dados.dataPublicacao;
  }

  if (dados.status === "publicado") {
    dataPublicacao =
      artigoAtual &&
      artigoEstaDisponivelPublicamente(artigoAtual) &&
      artigoAtual.dataPublicacao
        ? artigoAtual.dataPublicacao
        : new Date().toISOString();
  }

  const { data: slugEmUso } = await supabase
    .from("artigos")
    .select("id")
    .eq("slug", slug)
    .neq("id", id)
    .maybeSingle();

  if (slugEmUso) {
    return { sucesso: false, mensagem: "Essa URL já pertence a outro artigo." };
  }

  const { data: redirectEmUso } = await supabase
    .from("artigos_redirects")
    .select("artigo_id")
    .eq("slug_antigo", slug)
    .maybeSingle();

  if (redirectEmUso?.artigo_id && redirectEmUso.artigo_id !== id) {
    return {
      sucesso: false,
      mensagem: "Essa URL já foi utilizada por outro artigo.",
    };
  }

  if (redirectEmUso?.artigo_id === id) {
    await supabase.from("artigos_redirects").delete().eq("slug_antigo", slug);
  }

  const registro = {
    id,
    titulo: dados.titulo,
    slug,
    resumo: dados.resumo,
    conteudo: conteudoValidado,
    imagem_capa: dados.imagemCapa,
    imagem_capa_alt: dados.imagemCapaAlt,
    imagem_og: dados.imagemOg,
    categoria: dados.categoria || null,
    autor: dados.autor || "Dr. Luiz Fernando Marcondes",
    oab_autor: dados.oabAutor || null,
    seo_title: dados.seoTitle || null,
    seo_description: dados.seoDescription || null,
    seo_canonical: dados.seoCanonical || null,
    palavra_chave_principal: dados.palavraChavePrincipal || null,
    status: dados.status,
    data_publicacao: dataPublicacao,
    created_by: artigoAtual ? undefined : usuario.id,
    updated_by: usuario.id,
  };

  const operacao = artigoAtual
    ? supabase
        .from("artigos")
        .update(registro)
        .eq("id", id)
        .select("*")
        .single()
    : supabase.from("artigos").insert(registro).select("*").single();
  const { data: artigoSalvoData, error: artigoSalvoError } = await operacao;

  if (artigoSalvoError || !artigoSalvoData) {
    const mensagem =
      artigoSalvoError?.code === "23505"
        ? "Já existe um artigo com essa URL."
        : "Não foi possível salvar o artigo.";
    return { sucesso: false, mensagem };
  }

  if (artigoAtual && artigoAtual.slug !== slug) {
    const { error: redirectError } = await supabase
      .from("artigos_redirects")
      .upsert(
        { artigo_id: id, slug_antigo: artigoAtual.slug },
        { onConflict: "slug_antigo" },
      );

    if (redirectError) {
      return {
        sucesso: false,
        mensagem:
          "O artigo foi salvo, mas o redirect da URL anterior não pôde ser criado.",
      };
    }
  }

  revalidarConteudo(slug);
  if (artigoAtual?.slug && artigoAtual.slug !== slug) {
    revalidarConteudo(artigoAtual.slug);
  }

  return {
    sucesso: true,
    mensagem:
      dados.status === "publicado"
        ? "Artigo publicado."
        : dados.status === "programado"
          ? "Artigo programado."
          : "Rascunho salvo.",
    dados: { artigo: mapearArtigoDoBanco(artigoSalvoData as ArtigoBanco) },
  };
}

export async function alterarStatusArtigoAction(
  id: string,
  status: StatusArtigo,
): Promise<ResultadoAcao> {
  const { supabase } = await exigirAdministrador();
  if (!["rascunho", "publicado"].includes(status)) {
    return { sucesso: false, mensagem: "Status inválido para esta ação." };
  }

  const { data, error } = await supabase
    .from("artigos")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error || !data) {
    return { sucesso: false, mensagem: "Artigo não encontrado." };
  }

  const artigo = mapearArtigoDoBanco(data as ArtigoBanco);
  if (status === "publicado") {
    const erroPublicacao = validarCamposParaPublicacao(artigo);
    if (erroPublicacao) return { sucesso: false, mensagem: erroPublicacao };
  }

  const { error: updateError } = await supabase
    .from("artigos")
    .update({
      status,
      data_publicacao:
        status === "publicado"
          ? (artigo.dataPublicacao ?? new Date().toISOString())
          : null,
    })
    .eq("id", id);

  if (updateError) {
    return { sucesso: false, mensagem: "Não foi possível alterar o status." };
  }

  revalidarConteudo(artigo.slug);
  return {
    sucesso: true,
    mensagem:
      status === "publicado"
        ? "Artigo publicado."
        : "Artigo movido para rascunho.",
  };
}

export async function excluirArtigoAction(id: string): Promise<ResultadoAcao> {
  const { supabase } = await exigirAdministrador();
  const { data: artigo } = await supabase
    .from("artigos")
    .select("slug")
    .eq("id", id)
    .maybeSingle();
  const { error } = await supabase.from("artigos").delete().eq("id", id);

  if (error) {
    return { sucesso: false, mensagem: "Não foi possível excluir o artigo." };
  }

  revalidarConteudo(artigo?.slug as string | undefined);
  return { sucesso: true, mensagem: "Artigo excluído." };
}

export async function uploadImagemAction(
  formData: FormData,
): Promise<ResultadoAcao<{ url: string; path: string }>> {
  const { usuario, supabase } = await exigirAdministrador();
  const arquivo = formData.get("arquivo");

  if (!(arquivo instanceof File)) {
    return { sucesso: false, mensagem: "Selecione uma imagem." };
  }

  const extensao = MIME_EXTENSOES[arquivo.type];
  if (!extensao) {
    return {
      sucesso: false,
      mensagem: "Use uma imagem JPEG, PNG, WEBP ou AVIF.",
    };
  }

  if (arquivo.size <= 0 || arquivo.size > MAX_UPLOAD_SIZE) {
    return {
      sucesso: false,
      mensagem: "A imagem deve possuir no máximo 8 MB.",
    };
  }

  if (!(await arquivoPossuiAssinaturaValida(arquivo, arquivo.type))) {
    return {
      sucesso: false,
      mensagem: "O conteúdo do arquivo não corresponde a uma imagem válida.",
    };
  }

  const path = `${usuario.id}/${randomUUID()}.${extensao}`;
  const { error } = await supabase.storage
    .from(ARTIGOS_BUCKET)
    .upload(path, arquivo, {
      contentType: arquivo.type,
      upsert: false,
      cacheControl: "31536000",
    });

  if (error) {
    return { sucesso: false, mensagem: "Não foi possível enviar a imagem." };
  }

  const { data } = supabase.storage.from(ARTIGOS_BUCKET).getPublicUrl(path);
  return {
    sucesso: true,
    mensagem: "Upload concluído.",
    dados: { url: data.publicUrl, path },
  };
}
