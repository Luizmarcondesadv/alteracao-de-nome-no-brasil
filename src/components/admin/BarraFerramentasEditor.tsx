"use client";

import type { Editor } from "@tiptap/core";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Heading2,
  Heading3,
  Heading4,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Palette,
  Pilcrow,
  Quote,
  Redo2,
  RemoveFormatting,
  Undo2,
  Video,
} from "lucide-react";

import {
  CORES_EDITORIAIS,
  type CorEditorial,
} from "@/components/admin/extensoesEditor";

import styles from "./EditorTiptap.module.css";

export type PainelEditor = "link" | "imagem" | "youtube" | null;

interface BarraFerramentasEditorProps {
  editor: Editor;
  onAbrirPainel: (painel: Exclude<PainelEditor, null>) => void;
}

export function BarraFerramentasEditor({
  editor,
  onAbrirPainel,
}: BarraFerramentasEditorProps) {
  function alinharTexto(textAlign: "left" | "center" | "right") {
    const tipo = editor.isActive("heading") ? "heading" : "paragraph";
    editor.chain().focus().updateAttributes(tipo, { textAlign }).run();
  }

  function alternarCor(cor: CorEditorial) {
    const chain = editor.chain().focus();
    if (editor.isActive("destaqueEditorial", { cor })) {
      chain.unsetMark("destaqueEditorial").run();
    } else {
      chain.setMark("destaqueEditorial", { cor }).run();
    }
  }

  const botoesTexto = [
    {
      label: "Parágrafo",
      icon: Pilcrow,
      active: editor.isActive("paragraph"),
      action: () => editor.chain().focus().setParagraph().run(),
    },
    {
      label: "Título de seção",
      icon: Heading2,
      active: editor.isActive("heading", { level: 2 }),
      action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
    },
    {
      label: "Subtítulo",
      icon: Heading3,
      active: editor.isActive("heading", { level: 3 }),
      action: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
    },
    {
      label: "Intertítulo",
      icon: Heading4,
      active: editor.isActive("heading", { level: 4 }),
      action: () => editor.chain().focus().toggleHeading({ level: 4 }).run(),
    },
    {
      label: "Negrito",
      icon: Bold,
      active: editor.isActive("bold"),
      action: () => editor.chain().focus().toggleBold().run(),
    },
    {
      label: "Itálico",
      icon: Italic,
      active: editor.isActive("italic"),
      action: () => editor.chain().focus().toggleItalic().run(),
    },
  ];

  return (
    <div
      className={styles.toolbar}
      role="toolbar"
      aria-label="Formatação do artigo"
    >
      <div className={styles.toolbarGroup}>
        {botoesTexto.map((botao) => {
          const Icone = botao.icon;
          return (
            <button
              className={botao.active ? styles.active : undefined}
              key={botao.label}
              type="button"
              title={botao.label}
              aria-label={botao.label}
              aria-pressed={botao.active}
              onClick={botao.action}
            >
              <Icone size={17} aria-hidden="true" />
            </button>
          );
        })}
      </div>
      <div className={styles.toolbarGroup}>
        <button
          className={editor.isActive("bulletList") ? styles.active : undefined}
          type="button"
          title="Lista com marcadores"
          aria-label="Lista com marcadores"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List size={17} aria-hidden="true" />
        </button>
        <button
          className={editor.isActive("orderedList") ? styles.active : undefined}
          type="button"
          title="Lista numerada"
          aria-label="Lista numerada"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered size={17} aria-hidden="true" />
        </button>
        <button
          className={editor.isActive("blockquote") ? styles.active : undefined}
          type="button"
          title="Citação"
          aria-label="Citação"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <Quote size={17} aria-hidden="true" />
        </button>
        <button
          type="button"
          title="Separador"
          aria-label="Inserir separador"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
        >
          <Minus size={17} aria-hidden="true" />
        </button>
      </div>
      <div className={styles.toolbarGroup}>
        <button
          className={editor.isActive("link") ? styles.active : undefined}
          type="button"
          title="Adicionar ou editar link"
          aria-label="Adicionar ou editar link"
          onClick={() => onAbrirPainel("link")}
        >
          <Link2 size={17} aria-hidden="true" />
        </button>
        <button
          className={editor.isActive("image") ? styles.active : undefined}
          type="button"
          title={
            editor.isActive("image")
              ? "Editar imagem selecionada"
              : "Inserir imagem"
          }
          aria-label={
            editor.isActive("image")
              ? "Editar imagem selecionada"
              : "Inserir imagem"
          }
          onClick={() => onAbrirPainel("imagem")}
        >
          <ImagePlus size={17} aria-hidden="true" />
        </button>
        <button
          className={editor.isActive("youtube") ? styles.active : undefined}
          type="button"
          title={
            editor.isActive("youtube")
              ? "Editar vídeo selecionado"
              : "Inserir vídeo do YouTube"
          }
          aria-label={
            editor.isActive("youtube")
              ? "Editar vídeo selecionado"
              : "Inserir vídeo do YouTube"
          }
          onClick={() => onAbrirPainel("youtube")}
        >
          <Video size={17} aria-hidden="true" />
        </button>
      </div>
      <div className={styles.toolbarGroup}>
        <button
          type="button"
          title="Alinhar à esquerda"
          aria-label="Alinhar texto à esquerda"
          onClick={() => alinharTexto("left")}
        >
          <AlignLeft size={17} aria-hidden="true" />
        </button>
        <button
          type="button"
          title="Centralizar"
          aria-label="Centralizar texto"
          onClick={() => alinharTexto("center")}
        >
          <AlignCenter size={17} aria-hidden="true" />
        </button>
        <button
          type="button"
          title="Alinhar à direita"
          aria-label="Alinhar texto à direita"
          onClick={() => alinharTexto("right")}
        >
          <AlignRight size={17} aria-hidden="true" />
        </button>
      </div>
      <div className={styles.colorGroup} aria-label="Cor do texto">
        <Palette size={16} aria-hidden="true" />
        {CORES_EDITORIAIS.map((cor) => (
          <button
            className={`${styles.colorButton} ${styles[cor]} ${
              editor.isActive("destaqueEditorial", { cor })
                ? styles.activeColor
                : ""
            }`}
            key={cor}
            type="button"
            title={`Texto ${cor}`}
            aria-label={`Aplicar cor ${cor} ao texto`}
            onClick={() => alternarCor(cor)}
          />
        ))}
        <button
          type="button"
          title="Remover cor aplicada"
          aria-label="Remover cor aplicada"
          onClick={() =>
            editor.chain().focus().unsetMark("destaqueEditorial").run()
          }
        >
          <RemoveFormatting size={16} aria-hidden="true" />
        </button>
      </div>
      <div className={styles.toolbarGroup}>
        <button
          type="button"
          title="Desfazer"
          aria-label="Desfazer"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
        >
          <Undo2 size={17} aria-hidden="true" />
        </button>
        <button
          type="button"
          title="Refazer"
          aria-label="Refazer"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
        >
          <Redo2 size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
