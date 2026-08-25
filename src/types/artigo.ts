import type { JSONContent } from "@tiptap/core";

export const STATUS_ARTIGO = {
  rascunho: "rascunho",
  programado: "programado",
  publicado: "publicado",
} as const;

export type StatusArtigo = (typeof STATUS_ARTIGO)[keyof typeof STATUS_ARTIGO];

export interface Artigo {
  id: string;
  titulo: string;
  slug: string;
  resumo: string;
  conteudo: JSONContent;
  imagemCapa: string | null;
  imagemCapaAlt: string;
  imagemOg: string | null;
  categoria: string | null;
  autor: string;
  oabAutor: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  seoCanonical: string | null;
  palavraChavePrincipal: string | null;
  status: StatusArtigo;
  dataPublicacao: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ArtigoBanco {
  id: string;
  titulo: string;
  slug: string;
  resumo: string;
  conteudo: JSONContent;
  imagem_capa: string | null;
  imagem_capa_alt: string;
  imagem_og: string | null;
  categoria: string | null;
  autor: string;
  oab_autor: string | null;
  seo_title: string | null;
  seo_description: string | null;
  seo_canonical: string | null;
  palavra_chave_principal: string | null;
  status: StatusArtigo;
  data_publicacao: string | null;
  created_at: string;
  updated_at: string;
}

export interface PaginaArtigos {
  artigos: Artigo[];
  paginaAtual: number;
  totalPaginas: number;
  totalArtigos: number;
}
