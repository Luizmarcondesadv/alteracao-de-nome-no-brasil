import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/constants/site";
import { buscarArtigosParaSeo } from "@/services/artigos/consultasPublicas";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const artigos = await buscarArtigosParaSeo();
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/artigos`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...artigos.map((artigo) => ({
      url: `${SITE_URL}/artigos/${artigo.slug}`,
      lastModified: new Date(artigo.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
