import { notFound } from "next/navigation";

import { FormularioArtigo } from "@/components/admin/FormularioArtigo";
import { buscarArtigoAdmin } from "@/services/artigos/consultasAdmin";

interface EditarArtigoPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditarArtigoPage({
  params,
}: EditarArtigoPageProps) {
  const { id } = await params;
  const artigo = await buscarArtigoAdmin(id);
  if (!artigo) notFound();

  return <FormularioArtigo artigo={artigo} />;
}
