"use client";

import TiptapImage from "@tiptap/extension-image";
import Youtube from "@tiptap/extension-youtube";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import type { JSONContent } from "@tiptap/core";

import { obterEmbedYoutube, obterUrlSegura } from "@/lib/utils/links";

import { UploadImagem } from "./UploadImagem";
import styles from "./EditorTiptap.module.css";

interface EditorTiptapProps {
  conteudo: JSONContent;
  onChange: (conteudo: JSONContent) => void;
}

export function EditorTiptap({ conteudo, onChange }: EditorTiptapProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        code: false,
        codeBlock: false,
        strike: false,
        link: {
          openOnClick: false,
          autolink: true,
          HTMLAttributes: { rel: "noopener noreferrer" },
        },
      }),
      TiptapImage.configure({ allowBase64: false }),
      Youtube.configure({ nocookie: true, controls: true }),
    ],
    content: conteudo,
    editorProps: {
      attributes: {
        class: styles.editorArea,
        "aria-label": "Conteúdo do artigo",
      },
    },
    onUpdate({ editor: editorAtual }) {
      onChange(editorAtual.getJSON());
    },
  });

  if (!editor) {
    return <div className={styles.loading}>Carregando editor...</div>;
  }
  const editorAtivo = editor;

  function definirLink() {
    const linkAtual = editorAtivo.getAttributes("link").href as
      string | undefined;
    const url = window.prompt(
      "Cole a URL completa do link:",
      linkAtual ?? "https://",
    );
    if (url === null) return;
    if (!url.trim()) {
      editorAtivo.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    const urlSegura = obterUrlSegura(url);
    if (!urlSegura) {
      window.alert("Use uma URL HTTP ou HTTPS válida.");
      return;
    }

    editorAtivo
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: urlSegura })
      .run();
  }

  function inserirYoutube() {
    const url = window.prompt(
      "Cole o link do vídeo no YouTube:",
      "https://www.youtube.com/watch?v=",
    );
    if (!url) return;
    if (!obterEmbedYoutube(url)) {
      window.alert("Use um link válido de youtube.com ou youtu.be.");
      return;
    }
    editorAtivo.commands.setYoutubeVideo({ src: url });
  }

  function inserirImagem(url: string) {
    const alt =
      window.prompt(
        "Descreva a imagem para leitores e mecanismos de pesquisa:",
        "",
      ) ?? "";
    editorAtivo.chain().focus().setImage({ src: url, alt }).run();
  }

  const botoes = [
    {
      label: "P",
      title: "Parágrafo",
      active: editor.isActive("paragraph"),
      action: () => editor.chain().focus().setParagraph().run(),
    },
    {
      label: "H2",
      title: "Título de seção",
      active: editor.isActive("heading", { level: 2 }),
      action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
    },
    {
      label: "H3",
      title: "Subtítulo",
      active: editor.isActive("heading", { level: 3 }),
      action: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
    },
    {
      label: "B",
      title: "Negrito",
      active: editor.isActive("bold"),
      action: () => editor.chain().focus().toggleBold().run(),
    },
    {
      label: "I",
      title: "Itálico",
      active: editor.isActive("italic"),
      action: () => editor.chain().focus().toggleItalic().run(),
    },
    {
      label: "• Lista",
      title: "Lista com marcadores",
      active: editor.isActive("bulletList"),
      action: () => editor.chain().focus().toggleBulletList().run(),
    },
    {
      label: "1. Lista",
      title: "Lista numerada",
      active: editor.isActive("orderedList"),
      action: () => editor.chain().focus().toggleOrderedList().run(),
    },
    {
      label: "❝",
      title: "Citação",
      active: editor.isActive("blockquote"),
      action: () => editor.chain().focus().toggleBlockquote().run(),
    },
  ];

  return (
    <div className={styles.editorShell}>
      <div
        className={styles.toolbar}
        role="toolbar"
        aria-label="Formatação do artigo"
      >
        {botoes.map((botao) => (
          <button
            className={botao.active ? styles.active : undefined}
            key={botao.title}
            type="button"
            title={botao.title}
            onClick={botao.action}
          >
            {botao.label}
          </button>
        ))}
        <button
          className={editor.isActive("link") ? styles.active : undefined}
          type="button"
          title="Adicionar ou remover link"
          onClick={definirLink}
        >
          Link
        </button>
        <UploadImagem label="Imagem" onUpload={inserirImagem} compact />
        <button
          type="button"
          title="Inserir vídeo do YouTube"
          onClick={inserirYoutube}
        >
          YouTube
        </button>
        <button
          type="button"
          title="Inserir separador"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
        >
          Separador
        </button>
        <button
          type="button"
          title="Desfazer"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
        >
          ↶
        </button>
        <button
          type="button"
          title="Refazer"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
        >
          ↷
        </button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
