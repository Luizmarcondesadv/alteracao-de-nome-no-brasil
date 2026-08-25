import type { JSONContent } from "@tiptap/core";

import type { Artigo, ArtigoBanco } from "@/types/artigo";

export function mapearArtigoDoBanco(artigo: ArtigoBanco): Artigo {
  return {
    id: artigo.id,
    titulo: artigo.titulo,
    slug: artigo.slug,
    resumo: artigo.resumo,
    conteudo: artigo.conteudo,
    imagemCapa: artigo.imagem_capa,
    imagemCapaAlt: artigo.imagem_capa_alt,
    imagemOg: artigo.imagem_og,
    categoria: artigo.categoria,
    autor: artigo.autor,
    oabAutor: artigo.oab_autor,
    seoTitle: artigo.seo_title,
    seoDescription: artigo.seo_description,
    seoCanonical: artigo.seo_canonical,
    palavraChavePrincipal: artigo.palavra_chave_principal,
    status: artigo.status,
    dataPublicacao: artigo.data_publicacao,
    createdAt: artigo.created_at,
    updatedAt: artigo.updated_at,
  };
}

export function artigoEstaDisponivelPublicamente(artigo: Artigo): boolean {
  if (artigo.status === "publicado") {
    return true;
  }

  if (artigo.status !== "programado" || !artigo.dataPublicacao) {
    return false;
  }

  return new Date(artigo.dataPublicacao).getTime() <= Date.now();
}

export function conteudoPossuiTexto(conteudo: JSONContent): boolean {
  if (typeof conteudo.text === "string" && conteudo.text.trim()) {
    return true;
  }

  return Boolean(conteudo.content?.some(conteudoPossuiTexto));
}
