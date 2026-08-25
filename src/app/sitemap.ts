import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/constants/site";
import { buscarArtigosParaSeo } from "@/services/artigos/consultasPublicas";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const artigos = await buscarArtigosParaSeo();
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/artigos` },
    ...artigos.map((artigo) => ({
      url: `${SITE_URL}/artigos/${artigo.slug}`,
      lastModified: new Date(artigo.updatedAt),
    })),
  ];
}
