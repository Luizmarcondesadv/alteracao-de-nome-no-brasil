import { notFound } from "next/navigation";

import { ArtigoPublicacao } from "@/components/artigos/ArtigoPublicacao";
import { buscarArtigoAdmin } from "@/services/artigos/consultasAdmin";

interface PreviewArtigoPageProps {
  params: Promise<{ id: string }>;
}

export default async function PreviewArtigoPage({
  params,
}: PreviewArtigoPageProps) {
  const { id } = await params;
  const artigo = await buscarArtigoAdmin(id);
  if (!artigo) notFound();

  return <ArtigoPublicacao artigo={artigo} isPreview />;
}
