import { z } from "zod";

import { ARTIGOS_BUCKET } from "@/lib/constants/site";
import { obterEmbedYoutube, obterUrlSegura } from "@/lib/utils/links";
import { STATUS_ARTIGO } from "@/types/artigo";

const textoOpcional = z.string().trim().max(500).nullable().optional();
const tiposNosPermitidos = new Set([
  "doc",
  "paragraph",
  "text",
  "heading",
  "bulletList",
  "orderedList",
  "listItem",
  "blockquote",
  "hardBreak",
  "horizontalRule",
  "image",
  "youtube",
]);
const tiposMarcasPermitidas = new Set([
  "bold",
  "italic",
  "link",
  "destaqueEditorial",
]);
const tamanhosMidiaPermitidos = new Set(["compacto", "medio", "amplo"]);
const alinhamentosMidiaPermitidos = new Set(["esquerda", "centro", "direita"]);
const formatosImagemPermitidos = new Set([
  "original",
  "horizontal",
  "vertical",
  "quadrado",
]);
const alinhamentosTextoPermitidos = new Set(["left", "center", "right"]);
const coresEditoriaisPermitidas = new Set(["laranja", "marrom", "suave"]);

function atributoOpcionalEhPermitido(
  valor: unknown,
  permitidos: Set<string>,
): boolean {
  return valor == null || (typeof valor === "string" && permitidos.has(valor));
}

function imagemPertenceAoStorage(url: string): boolean {
  try {
    const projectUrl = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "");
    const imageUrl = new URL(url);
    return (
      imageUrl.protocol === "https:" &&
      imageUrl.hostname === projectUrl.hostname &&
      imageUrl.pathname.startsWith(
        `/storage/v1/object/public/${ARTIGOS_BUCKET}/`,
      )
    );
  } catch {
    return false;
  }
}

function conteudoTiptapEhSeguro(valor: unknown): boolean {
  if (!valor || typeof valor !== "object") return false;
  const no = valor as {
    type?: unknown;
    attrs?: Record<string, unknown>;
    marks?: Array<{ type?: unknown; attrs?: Record<string, unknown> }>;
    content?: unknown[];
    text?: unknown;
  };

  if (typeof no.type !== "string" || !tiposNosPermitidos.has(no.type)) {
    return false;
  }
  if (no.type === "text" && typeof no.text !== "string") return false;

  if (no.type === "image") {
    const src = no.attrs?.src;
    if (typeof src !== "string" || !imagemPertenceAoStorage(src)) return false;
    if (no.attrs?.alt != null && typeof no.attrs.alt !== "string") return false;
    if (
      no.attrs?.title != null &&
      (typeof no.attrs.title !== "string" || no.attrs.title.length > 300)
    ) {
      return false;
    }
    if (
      !atributoOpcionalEhPermitido(
        no.attrs?.tamanho,
        tamanhosMidiaPermitidos,
      ) ||
      !atributoOpcionalEhPermitido(
        no.attrs?.alinhamento,
        alinhamentosMidiaPermitidos,
      ) ||
      !atributoOpcionalEhPermitido(no.attrs?.formato, formatosImagemPermitidos)
    ) {
      return false;
    }
  }

  if (no.type === "youtube") {
    const src = no.attrs?.src;
    if (typeof src !== "string" || !obterEmbedYoutube(src)) return false;
    if (
      no.attrs?.title != null &&
      (typeof no.attrs.title !== "string" || no.attrs.title.length > 180)
    ) {
      return false;
    }
    if (
      !atributoOpcionalEhPermitido(
        no.attrs?.tamanho,
        tamanhosMidiaPermitidos,
      ) ||
      !atributoOpcionalEhPermitido(
        no.attrs?.alinhamento,
        alinhamentosMidiaPermitidos,
      )
    ) {
      return false;
    }
  }

  if (
    ["paragraph", "heading"].includes(no.type) &&
    !atributoOpcionalEhPermitido(
      no.attrs?.textAlign,
      alinhamentosTextoPermitidos,
    )
  ) {
    return false;
  }

  const possuiMarcaInsegura = no.marks?.some((marca) => {
    if (
      typeof marca.type !== "string" ||
      !tiposMarcasPermitidas.has(marca.type)
    ) {
      return true;
    }
    if (marca.type === "destaqueEditorial") {
      return !atributoOpcionalEhPermitido(
        marca.attrs?.cor,
        coresEditoriaisPermitidas,
      );
    }
    if (marca.type !== "link") return false;
    const href = marca.attrs?.href;
    return typeof href !== "string" || !obterUrlSegura(href);
  });
  if (possuiMarcaInsegura) return false;

  return no.content?.every(conteudoTiptapEhSeguro) ?? true;
}

const urlImagemSchema = z
  .string()
  .url()
  .refine(
    imagemPertenceAoStorage,
    "A imagem precisa ter sido enviada ao Storage do projeto.",
  )
  .nullable();

const canonicalSchema = z
  .string()
  .url()
  .refine(
    (url) => Boolean(obterUrlSegura(url)),
    "Informe uma URL HTTP ou HTTPS válida.",
  )
  .nullable()
  .optional();

export const artigoSchema = z.object({
  id: z.string().uuid().optional(),
  titulo: z.string().trim().max(180),
  slug: z
    .string()
    .trim()
    .max(180)
    .regex(
      /^(?:[a-z0-9]+(?:-[a-z0-9]+)*)?$/,
      "A URL aceita apenas letras minúsculas, números e hífens simples.",
    ),
  resumo: z.string().trim().max(500),
  conteudo: z
    .object({
      type: z.literal("doc"),
      content: z.array(z.unknown()).optional(),
    })
    .passthrough()
    .refine(
      conteudoTiptapEhSeguro,
      "O conteúdo possui um elemento ou link não permitido.",
    ),
  imagemCapa: urlImagemSchema,
  imagemCapaAlt: z.string().trim().max(300),
  imagemOg: urlImagemSchema,
  categoria: textoOpcional,
  autor: z.string().trim().max(120),
  oabAutor: textoOpcional,
  seoTitle: z.string().trim().max(70).nullable().optional(),
  seoDescription: z.string().trim().max(170).nullable().optional(),
  seoCanonical: canonicalSchema,
  palavraChavePrincipal: textoOpcional,
  status: z.enum([
    STATUS_ARTIGO.rascunho,
    STATUS_ARTIGO.programado,
    STATUS_ARTIGO.publicado,
  ]),
  dataPublicacao: z.string().datetime().nullable(),
});

export type ArtigoFormulario = z.infer<typeof artigoSchema>;
