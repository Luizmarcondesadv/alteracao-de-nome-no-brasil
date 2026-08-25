import { SITE_NAME, SITE_URL } from "@/lib/constants/site";
import { buscarArtigosPublicados } from "@/services/artigos/consultasPublicas";

function escaparXml(valor: string): string {
  return valor
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const { artigos } = await buscarArtigosPublicados(1, 50);
  const itens = artigos
    .map((artigo) => {
      const url = `${SITE_URL}/artigos/${artigo.slug}`;
      const data = artigo.dataPublicacao ?? artigo.createdAt;
      return `<item>
  <title>${escaparXml(artigo.titulo)}</title>
  <link>${url}</link>
  <guid isPermaLink="true">${url}</guid>
  <description>${escaparXml(artigo.resumo)}</description>
  <pubDate>${new Date(data).toUTCString()}</pubDate>
  <atom:updated>${new Date(artigo.updatedAt).toISOString()}</atom:updated>
</item>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${SITE_NAME}</title>
  <link>${SITE_URL}/artigos</link>
  <description>Artigos jurídicos sobre alteração de sobrenome no Brasil.</description>
  <language>pt-BR</language>
  <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
  ${itens}
</channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control":
        "public, max-age=60, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
