import "server-only";

import { unstable_cache } from "next/cache";

import { DEFAULT_PAGE_SIZE } from "@/lib/constants/site";
import { criarSupabasePublico } from "@/lib/supabase/public";
import { mapearArtigoDoBanco } from "@/lib/utils/artigos";
import type { Artigo, ArtigoBanco, PaginaArtigos } from "@/types/artigo";

async function consultarArtigosPublicados(
  pagina: number,
  limite: number,
): Promise<PaginaArtigos> {
  const supabase = criarSupabasePublico();
  const inicio = (pagina - 1) * limite;
  const fim = inicio + limite - 1;
  const { data, error, count } = await supabase
    .from("artigos")
    .select("*", { count: "exact" })
    .order("data_publicacao", { ascending: false })
    .range(inicio, fim);

  if (error || !data) {
    return {
      artigos: [],
      paginaAtual: pagina,
      totalPaginas: 0,
      totalArtigos: 0,
    };
  }

  const totalArtigos = count ?? 0;
  return {
    artigos: (data as ArtigoBanco[]).map(mapearArtigoDoBanco),
    paginaAtual: pagina,
    totalPaginas: Math.ceil(totalArtigos / limite),
    totalArtigos,
  };
}

export const buscarArtigosPublicados = unstable_cache(
  consultarArtigosPublicados,
  ["artigos-publicados"],
  { revalidate: 60, tags: ["artigos"] },
);

async function consultarArtigoPorSlug(slug: string): Promise<Artigo | null> {
  const supabase = criarSupabasePublico();
  const { data, error } = await supabase
    .from("artigos")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return mapearArtigoDoBanco(data as ArtigoBanco);
}

export const buscarArtigoPublicadoPorSlug = unstable_cache(
  consultarArtigoPorSlug,
  ["artigo-publicado-por-slug"],
  { revalidate: 60, tags: ["artigos"] },
);

async function consultarDestinoRedirect(
  slugAntigo: string,
): Promise<string | null> {
  const supabase = criarSupabasePublico();
  const { data: redirectData, error: redirectError } = await supabase
    .from("artigos_redirects")
    .select("artigo_id")
    .eq("slug_antigo", slugAntigo)
    .maybeSingle();

  if (redirectError || !redirectData) {
    return null;
  }

  const { data: artigoData, error: artigoError } = await supabase
    .from("artigos")
    .select("slug")
    .eq("id", redirectData.artigo_id)
    .maybeSingle();

  if (artigoError || !artigoData) {
    return null;
  }

  return artigoData.slug as string;
}

export const buscarDestinoRedirect = unstable_cache(
  consultarDestinoRedirect,
  ["redirect-artigo"],
  { revalidate: 60, tags: ["artigos"] },
);

async function consultarArtigosRelacionados(
  artigoId: string,
  categoria: string | null,
): Promise<Artigo[]> {
  const supabase = criarSupabasePublico();
  let query = supabase
    .from("artigos")
    .select("*")
    .neq("id", artigoId)
    .order("data_publicacao", { ascending: false })
    .limit(3);

  if (categoria) {
    query = query.eq("categoria", categoria);
  }

  const { data, error } = await query;

  if (error || !data) {
    return [];
  }

  return (data as ArtigoBanco[]).map(mapearArtigoDoBanco);
}

export const buscarArtigosRelacionados = unstable_cache(
  consultarArtigosRelacionados,
  ["artigos-relacionados"],
  { revalidate: 60, tags: ["artigos"] },
);

export async function buscarArtigosParaSeo(limite = 1000): Promise<Artigo[]> {
  const pagina = await consultarArtigosPublicados(
    1,
    limite || DEFAULT_PAGE_SIZE,
  );
  return pagina.artigos;
}
