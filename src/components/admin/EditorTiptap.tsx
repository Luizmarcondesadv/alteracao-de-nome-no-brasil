"use client";

import { useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import type { JSONContent } from "@tiptap/core";
import { Eye, Pilcrow } from "lucide-react";

import {
  BarraFerramentasEditor,
  type PainelEditor,
} from "@/components/admin/BarraFerramentasEditor";
import {
  AlinhamentoEditorial,
  DestaqueEditorial,
  ImagemEditorial,
  YoutubeEditorial,
} from "@/components/admin/extensoesEditor";
import { PainelInsercaoEditor } from "@/components/admin/PainelInsercaoEditor";
import { ConteudoTiptap } from "@/components/artigos/ConteudoTiptap";

import styles from "./EditorTiptap.module.css";

interface EditorTiptapProps {
  conteudo: JSONContent;
  onChange: (conteudo: JSONContent) => void;
}

function contarPalavras(texto: string): number {
  return texto.trim() ? texto.trim().split(/\s+/u).length : 0;
}

export function EditorTiptap({ conteudo, onChange }: EditorTiptapProps) {
  const [visualizacao, setVisualizacao] = useState<"edicao" | "preview">(
    "edicao",
  );
  const [painel, setPainel] = useState<PainelEditor>(null);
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
      ImagemEditorial.configure({ allowBase64: false }),
      YoutubeEditorial.configure({ nocookie: true, controls: true }),
      AlinhamentoEditorial,
      DestaqueEditorial,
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
  })!;

  if (!editor) {
    return <div className={styles.loading}>Carregando editor...</div>;
  }

  const palavras = contarPalavras(editor.getText());
  const minutos = palavras ? Math.max(1, Math.ceil(palavras / 220)) : 0;

  return (
    <div className={styles.editorShell}>
      <div className={styles.viewTabs}>
        <button
          className={visualizacao === "edicao" ? styles.activeView : undefined}
          type="button"
          onClick={() => setVisualizacao("edicao")}
        >
          <Pilcrow size={16} aria-hidden="true" /> Escrever
        </button>
        <button
          className={visualizacao === "preview" ? styles.activeView : undefined}
          type="button"
          onClick={() => {
            setPainel(null);
            setVisualizacao("preview");
          }}
        >
          <Eye size={16} aria-hidden="true" /> Visualizar conteúdo
        </button>
      </div>

      {visualizacao === "edicao" ? (
        <>
          <BarraFerramentasEditor editor={editor} onAbrirPainel={setPainel} />
          {painel ? (
            <PainelInsercaoEditor
              editor={editor}
              key={painel}
              tipo={painel}
              onFechar={() => setPainel(null)}
            />
          ) : null}
          <EditorContent editor={editor} />
        </>
      ) : (
        <div className={styles.previewArea}>
          <ConteudoTiptap conteudo={editor.getJSON()} />
        </div>
      )}

      <div className={styles.editorFooter} aria-live="polite">
        <span>{palavras} palavras</span>
        <span>
          {minutos
            ? `${minutos} min de leitura estimada`
            : "Comece a escrever para calcular o tempo de leitura"}
        </span>
      </div>
    </div>
  );
}
