import { Extension, Mark, mergeAttributes } from "@tiptap/core";
import TiptapImage from "@tiptap/extension-image";
import Youtube from "@tiptap/extension-youtube";

export const TAMANHOS_MIDIA = ["compacto", "medio", "amplo"] as const;
export const ALINHAMENTOS_MIDIA = ["esquerda", "centro", "direita"] as const;
export const FORMATOS_IMAGEM = [
  "original",
  "horizontal",
  "vertical",
  "quadrado",
] as const;
export const ALINHAMENTOS_TEXTO = ["left", "center", "right"] as const;
export const CORES_EDITORIAIS = ["laranja", "marrom", "suave"] as const;

export type TamanhoMidia = (typeof TAMANHOS_MIDIA)[number];
export type AlinhamentoMidia = (typeof ALINHAMENTOS_MIDIA)[number];
export type FormatoImagem = (typeof FORMATOS_IMAGEM)[number];
export type AlinhamentoTexto = (typeof ALINHAMENTOS_TEXTO)[number];
export type CorEditorial = (typeof CORES_EDITORIAIS)[number];

export const ImagemEditorial = TiptapImage.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      tamanho: {
        default: "amplo",
        parseHTML: (element) => element.getAttribute("data-tamanho") || "amplo",
        renderHTML: (attributes) => ({ "data-tamanho": attributes.tamanho }),
      },
      alinhamento: {
        default: "centro",
        parseHTML: (element) =>
          element.getAttribute("data-alinhamento") || "centro",
        renderHTML: (attributes) => ({
          "data-alinhamento": attributes.alinhamento,
        }),
      },
      formato: {
        default: "original",
        parseHTML: (element) =>
          element.getAttribute("data-formato") || "original",
        renderHTML: (attributes) => ({ "data-formato": attributes.formato }),
      },
    };
  },
});

export const YoutubeEditorial = Youtube.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      title: {
        default: "Vídeo do YouTube",
        parseHTML: (element) =>
          element.getAttribute("data-title") || "Vídeo do YouTube",
        renderHTML: (attributes) => ({ "data-title": attributes.title }),
      },
      tamanho: {
        default: "amplo",
        parseHTML: (element) => element.getAttribute("data-tamanho") || "amplo",
        renderHTML: (attributes) => ({ "data-tamanho": attributes.tamanho }),
      },
      alinhamento: {
        default: "centro",
        parseHTML: (element) =>
          element.getAttribute("data-alinhamento") || "centro",
        renderHTML: (attributes) => ({
          "data-alinhamento": attributes.alinhamento,
        }),
      },
    };
  },
});

export const AlinhamentoEditorial = Extension.create({
  name: "alinhamentoEditorial",

  addGlobalAttributes() {
    return [
      {
        types: ["heading", "paragraph"],
        attributes: {
          textAlign: {
            default: null,
            parseHTML: (element) => element.getAttribute("data-text-align"),
            renderHTML: (attributes) =>
              attributes.textAlign
                ? { "data-text-align": attributes.textAlign }
                : {},
          },
        },
      },
    ];
  },
});

export const DestaqueEditorial = Mark.create({
  name: "destaqueEditorial",

  addAttributes() {
    return {
      cor: {
        default: "laranja",
        parseHTML: (element) =>
          element.getAttribute("data-cor-editorial") || "laranja",
        renderHTML: (attributes) => ({
          "data-cor-editorial": attributes.cor,
        }),
      },
    };
  },

  parseHTML() {
    return [{ tag: "span[data-cor-editorial]" }];
  },

  renderHTML({ HTMLAttributes }) {
    return ["span", mergeAttributes(HTMLAttributes), 0];
  },
});
