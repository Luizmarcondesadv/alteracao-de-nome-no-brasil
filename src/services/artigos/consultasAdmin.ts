import "server-only";

import { exigirAdministrador } from "@/lib/auth/admin";
import { mapearArtigoDoBanco } from "@/lib/utils/artigos";
import type { Artigo, ArtigoBanco, StatusArtigo } from "@/types/artigo";

interface FiltrosArtigosAdmin {
  busca?: string;
  status?: StatusArtigo | "todos";
}

export async function buscarArtigosAdmin(
  filtros: FiltrosArtigosAdmin = {},
): Promise<Artigo[]> {
  const { supabase } = await exigirAdministrador();
  let query = supabase
    .from("artigos")
    .select("*")
    .order("updated_at", { ascending: false });

  if (filtros.busca?.trim()) {
    const buscaSegura = filtros.busca.trim().replace(/[%_,]/g, "");
    query = query.ilike("titulo", `%${buscaSegura}%`);
  }

  if (filtros.status && filtros.status !== "todos") {
    query = query.eq("status", filtros.status);
  }

  const { data, error } = await query;
  if (error) {
    throw new Error("Não foi possível carregar os artigos.");
  }

  return ((data ?? []) as ArtigoBanco[]).map(mapearArtigoDoBanco);
}

export async function buscarArtigoAdmin(id: string): Promise<Artigo | null> {
  const { supabase } = await exigirAdministrador();
  const { data, error } = await supabase
    .from("artigos")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error("Não foi possível carregar o artigo.");
  }

  return data ? mapearArtigoDoBanco(data as ArtigoBanco) : null;
}
