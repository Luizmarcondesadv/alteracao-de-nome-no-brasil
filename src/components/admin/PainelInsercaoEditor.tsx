"use client";

import Image from "next/image";
import { useState } from "react";
import type { Editor } from "@tiptap/core";
import { X } from "lucide-react";

import type { PainelEditor } from "@/components/admin/BarraFerramentasEditor";
import {
  ALINHAMENTOS_MIDIA,
  FORMATOS_IMAGEM,
  TAMANHOS_MIDIA,
  type AlinhamentoMidia,
  type FormatoImagem,
  type TamanhoMidia,
} from "@/components/admin/extensoesEditor";
import { obterEmbedYoutube, obterUrlSegura } from "@/lib/utils/links";

import { UploadImagem } from "./UploadImagem";
import styles from "./EditorTiptap.module.css";

interface PainelInsercaoEditorProps {
  editor: Editor;
  tipo: Exclude<PainelEditor, null>;
  onFechar: () => void;
}

interface EstadoImagem {
  url: string;
  alt: string;
  legenda: string;
  formato: FormatoImagem;
  tamanho: TamanhoMidia;
  alinhamento: AlinhamentoMidia;
  editando: boolean;
}

interface EstadoYoutube {
  url: string;
  titulo: string;
  tamanho: TamanhoMidia;
  alinhamento: AlinhamentoMidia;
  editando: boolean;
}

const ROTULOS_TAMANHO: Record<TamanhoMidia, string> = {
  compacto: "Compacta — até 352 px",
  medio: "Média — até 544 px",
  amplo: "Grande — largura do texto",
};

const ROTULOS_FORMATO: Record<FormatoImagem, string> = {
  original: "Original — sem corte",
  horizontal: "Horizontal — 16:9",
  vertical: "Vertical — 3:4",
  quadrado: "Quadrada — 1:1",
};

const ROTULOS_ALINHAMENTO: Record<AlinhamentoMidia, string> = {
  esquerda: "Esquerda",
  centro: "Centro",
  direita: "Direita",
};

function criarEstadoImagem(editor: Editor): EstadoImagem {
  const editando = editor.isActive("image");
  const atributos = editando ? editor.getAttributes("image") : {};
  return {
    url: String(atributos.src ?? ""),
    alt: String(atributos.alt ?? ""),
    legenda: String(atributos.title ?? ""),
    formato: FORMATOS_IMAGEM.includes(atributos.formato)
      ? atributos.formato
      : "original",
    tamanho: TAMANHOS_MIDIA.includes(atributos.tamanho)
      ? atributos.tamanho
      : "amplo",
    alinhamento: ALINHAMENTOS_MIDIA.includes(atributos.alinhamento)
      ? atributos.alinhamento
      : "centro",
    editando,
  };
}

function criarEstadoYoutube(editor: Editor): EstadoYoutube {
  const editando = editor.isActive("youtube");
  const atributos = editando ? editor.getAttributes("youtube") : {};
  const titulo = String(atributos.title ?? "");
  return {
    url: String(atributos.src ?? ""),
    titulo: titulo === "Vídeo do YouTube" ? "" : titulo,
    tamanho: TAMANHOS_MIDIA.includes(atributos.tamanho)
      ? atributos.tamanho
      : "amplo",
    alinhamento: ALINHAMENTOS_MIDIA.includes(atributos.alinhamento)
      ? atributos.alinhamento
      : "centro",
    editando,
  };
}

export function PainelInsercaoEditor({
  editor,
  tipo,
  onFechar,
}: PainelInsercaoEditorProps) {
  const { from, to, empty } = editor.state.selection;
  const [erro, setErro] = useState("");
  const [urlLink, setUrlLink] = useState(() =>
    String(editor.getAttributes("link").href ?? ""),
  );
  const [textoLink, setTextoLink] = useState(() =>
    empty ? "" : editor.state.doc.textBetween(from, to, " "),
  );
  const [imagem, setImagem] = useState(() => criarEstadoImagem(editor));
  const [youtube, setYoutube] = useState(() => criarEstadoYoutube(editor));

  function concluir() {
    setErro("");
    onFechar();
  }

  function confirmarLink() {
    const href = obterUrlSegura(urlLink.trim());
    if (!href) {
      setErro("Informe uma URL completa ou um caminho interno, como /artigos.");
      return;
    }

    if (editor.state.selection.empty && !editor.isActive("link")) {
      editor
        .chain()
        .focus()
        .insertContent({
          type: "text",
          text: textoLink.trim() || href,
          marks: [{ type: "link", attrs: { href } }],
        })
        .run();
    } else {
      editor.chain().focus().extendMarkRange("link").setLink({ href }).run();
    }
    concluir();
  }

  function removerLink() {
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    concluir();
  }

  function confirmarImagem() {
    if (!imagem.url) {
      setErro("Envie uma imagem antes de inseri-la no conteúdo.");
      return;
    }
    if (!imagem.alt.trim()) {
      setErro("Descreva a imagem no campo de texto alternativo.");
      return;
    }

    const attrs = {
      src: imagem.url,
      alt: imagem.alt.trim(),
      title: imagem.legenda.trim() || null,
      formato: imagem.formato,
      tamanho: imagem.tamanho,
      alinhamento: imagem.alinhamento,
    };
    if (imagem.editando) {
      editor.chain().focus().updateAttributes("image", attrs).run();
    } else {
      editor
        .chain()
        .focus()
        .insertContent([{ type: "image", attrs }, { type: "paragraph" }])
        .run();
    }
    concluir();
  }

  function removerImagem() {
    editor.chain().focus().deleteSelection().run();
    concluir();
  }

  function confirmarYoutube() {
    if (!obterEmbedYoutube(youtube.url)) {
      setErro("Cole um link válido de youtube.com ou youtu.be.");
      return;
    }

    const attrs = {
      src: youtube.url,
      title: youtube.titulo.trim() || "Vídeo do YouTube",
      tamanho: youtube.tamanho,
      alinhamento: youtube.alinhamento,
    };
    if (youtube.editando) {
      editor.chain().focus().updateAttributes("youtube", attrs).run();
    } else {
      editor
        .chain()
        .focus()
        .insertContent([{ type: "youtube", attrs }, { type: "paragraph" }])
        .run();
    }
    concluir();
  }

  function removerYoutube() {
    editor.chain().focus().deleteSelection().run();
    concluir();
  }

  const tituloPainel =
    tipo === "link"
      ? "Configurar link"
      : tipo === "imagem"
        ? imagem.editando
          ? "Editar imagem"
          : "Inserir imagem"
        : youtube.editando
          ? "Editar vídeo"
          : "Inserir vídeo do YouTube";

  return (
    <div className={styles.insertionPanel}>
      <div className={styles.insertionHeader}>
        <div>
          <strong>{tituloPainel}</strong>
          <span>
            O resultado pode ser conferido na aba Visualizar conteúdo.
          </span>
        </div>
        <button type="button" aria-label="Fechar painel" onClick={onFechar}>
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      {tipo === "link" ? (
        <div className={styles.panelFields}>
          <label htmlFor="editor-link-url">Destino do link</label>
          <input
            id="editor-link-url"
            type="text"
            value={urlLink}
            onChange={(event) => setUrlLink(event.target.value)}
            placeholder="https://exemplo.com ou /artigos"
          />
          {editor.state.selection.empty && !editor.isActive("link") ? (
            <>
              <label htmlFor="editor-link-text">Texto exibido</label>
              <input
                id="editor-link-text"
                value={textoLink}
                onChange={(event) => setTextoLink(event.target.value)}
                placeholder="Ex.: veja os documentos necessários"
              />
            </>
          ) : null}
          <div className={styles.panelActions}>
            <button type="button" onClick={confirmarLink}>
              Aplicar link
            </button>
            {editor.isActive("link") ? (
              <button
                className={styles.destructiveAction}
                type="button"
                onClick={removerLink}
              >
                Remover link
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {tipo === "imagem" ? (
        <div className={styles.panelFields}>
          {!imagem.url ? (
            <UploadImagem
              label="Selecionar e enviar imagem"
              onUpload={(url) => setImagem((atual) => ({ ...atual, url }))}
            />
          ) : (
            <div className={styles.uploadedImage}>
              <Image
                src={imagem.url}
                alt="Prévia da imagem selecionada"
                width={900}
                height={520}
              />
              {!imagem.editando ? (
                <button
                  type="button"
                  onClick={() => setImagem((atual) => ({ ...atual, url: "" }))}
                >
                  Trocar arquivo
                </button>
              ) : null}
            </div>
          )}
          <label htmlFor="editor-image-alt">
            Texto alternativo obrigatório
          </label>
          <input
            id="editor-image-alt"
            value={imagem.alt}
            onChange={(event) =>
              setImagem((atual) => ({ ...atual, alt: event.target.value }))
            }
            maxLength={300}
            placeholder="Descreva objetivamente o que aparece na imagem"
          />
          <label htmlFor="editor-image-caption">Legenda opcional</label>
          <input
            id="editor-image-caption"
            value={imagem.legenda}
            onChange={(event) =>
              setImagem((atual) => ({
                ...atual,
                legenda: event.target.value,
              }))
            }
            maxLength={300}
            placeholder="Fonte, contexto ou explicação da imagem"
          />
          <div className={styles.mediaOptions}>
            <div>
              <label htmlFor="editor-image-format">Formato da imagem</label>
              <select
                id="editor-image-format"
                value={imagem.formato}
                onChange={(event) =>
                  setImagem((atual) => ({
                    ...atual,
                    formato: event.target.value as FormatoImagem,
                  }))
                }
              >
                {FORMATOS_IMAGEM.map((valor) => (
                  <option value={valor} key={valor}>
                    {ROTULOS_FORMATO[valor]}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <OpcoesMidia
            prefixo="image"
            tamanho={imagem.tamanho}
            alinhamento={imagem.alinhamento}
            onTamanho={(tamanho) =>
              setImagem((atual) => ({ ...atual, tamanho }))
            }
            onAlinhamento={(alinhamento) =>
              setImagem((atual) => ({ ...atual, alinhamento }))
            }
          />
          <p className={styles.mediaHelp}>
            O formato define o recorte. O tamanho define a largura com que a
            imagem aparecerá no artigo.
          </p>
          <div className={styles.panelActions}>
            <button type="button" onClick={confirmarImagem}>
              {imagem.editando ? "Atualizar imagem" : "Inserir no artigo"}
            </button>
            {imagem.editando ? (
              <button
                className={styles.destructiveAction}
                type="button"
                onClick={removerImagem}
              >
                Remover imagem
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {tipo === "youtube" ? (
        <div className={styles.panelFields}>
          <label htmlFor="editor-youtube-url">Link do vídeo</label>
          <input
            id="editor-youtube-url"
            type="url"
            value={youtube.url}
            onChange={(event) =>
              setYoutube((atual) => ({ ...atual, url: event.target.value }))
            }
            placeholder="https://www.youtube.com/watch?v=..."
          />
          <label htmlFor="editor-youtube-title">
            Título acessível do vídeo
          </label>
          <input
            id="editor-youtube-title"
            value={youtube.titulo}
            onChange={(event) =>
              setYoutube((atual) => ({
                ...atual,
                titulo: event.target.value,
              }))
            }
            maxLength={180}
            placeholder="Ex.: Como regularizar o sobrenome no Brasil"
          />
          <OpcoesMidia
            prefixo="youtube"
            tamanho={youtube.tamanho}
            alinhamento={youtube.alinhamento}
            onTamanho={(tamanho) =>
              setYoutube((atual) => ({ ...atual, tamanho }))
            }
            onAlinhamento={(alinhamento) =>
              setYoutube((atual) => ({ ...atual, alinhamento }))
            }
          />
          <div className={styles.panelActions}>
            <button type="button" onClick={confirmarYoutube}>
              {youtube.editando ? "Atualizar vídeo" : "Inserir no artigo"}
            </button>
            {youtube.editando ? (
              <button
                className={styles.destructiveAction}
                type="button"
                onClick={removerYoutube}
              >
                Remover vídeo
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {erro ? (
        <p className={styles.panelError} role="alert">
          {erro}
        </p>
      ) : null}
    </div>
  );
}

interface OpcoesMidiaProps {
  prefixo: string;
  tamanho: TamanhoMidia;
  alinhamento: AlinhamentoMidia;
  onTamanho: (tamanho: TamanhoMidia) => void;
  onAlinhamento: (alinhamento: AlinhamentoMidia) => void;
}

function OpcoesMidia({
  prefixo,
  tamanho,
  alinhamento,
  onTamanho,
  onAlinhamento,
}: OpcoesMidiaProps) {
  return (
    <div className={styles.mediaOptions}>
      <div>
        <label htmlFor={`editor-${prefixo}-size`}>Tamanho</label>
        <select
          id={`editor-${prefixo}-size`}
          value={tamanho}
          onChange={(event) => onTamanho(event.target.value as TamanhoMidia)}
        >
          {TAMANHOS_MIDIA.map((valor) => (
            <option value={valor} key={valor}>
              {ROTULOS_TAMANHO[valor]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`editor-${prefixo}-align`}>Alinhamento</label>
        <select
          id={`editor-${prefixo}-align`}
          value={alinhamento}
          onChange={(event) =>
            onAlinhamento(event.target.value as AlinhamentoMidia)
          }
        >
          {ALINHAMENTOS_MIDIA.map((valor) => (
            <option value={valor} key={valor}>
              {ROTULOS_ALINHAMENTO[valor]}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
