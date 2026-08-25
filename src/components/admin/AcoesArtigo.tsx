"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  alterarStatusArtigoAction,
  excluirArtigoAction,
} from "@/app/admin/(painel)/artigos/actions";
import { artigoEstaDisponivelPublicamente } from "@/lib/utils/artigos";
import type { Artigo } from "@/types/artigo";

import styles from "./AcoesArtigo.module.css";

interface AcoesArtigoProps {
  artigo: Artigo;
}

export function AcoesArtigo({ artigo }: AcoesArtigoProps) {
  const router = useRouter();
  const [estado, setEstado] = useState<"idle" | "saving" | "deleting">("idle");
  const [mensagem, setMensagem] = useState("");
  const estaPublico = artigoEstaDisponivelPublicamente(artigo);

  async function alterarStatus() {
    setEstado("saving");
    setMensagem(estaPublico ? "Salvando como rascunho..." : "Publicando...");
    const resultado = await alterarStatusArtigoAction(
      artigo.id,
      estaPublico ? "rascunho" : "publicado",
    );
    setEstado("idle");
    setMensagem(resultado.mensagem);
    if (resultado.sucesso) router.refresh();
  }

  async function excluir() {
    const confirmou = window.confirm(
      `Excluir definitivamente “${artigo.titulo || "Artigo sem título"}”?`,
    );
    if (!confirmou) return;

    setEstado("deleting");
    setMensagem("Excluindo...");
    const resultado = await excluirArtigoAction(artigo.id);
    setEstado("idle");
    setMensagem(resultado.mensagem);
    if (resultado.sucesso) router.refresh();
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.actions}>
        {estaPublico ? (
          <Link
            href={`/artigos/${artigo.slug}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visualizar
          </Link>
        ) : (
          <Link href={`/admin/artigos/${artigo.id}/preview`} target="_blank">
            Preview
          </Link>
        )}
        <Link href={`/admin/artigos/${artigo.id}`}>Editar</Link>
        <button
          type="button"
          onClick={alterarStatus}
          disabled={estado !== "idle"}
        >
          {estaPublico ? "Rascunho" : "Publicar"}
        </button>
        <button
          className={styles.deleteButton}
          type="button"
          onClick={excluir}
          disabled={estado !== "idle"}
        >
          Excluir
        </button>
      </div>
      {mensagem ? <span className={styles.message}>{mensagem}</span> : null}
    </div>
  );
}
