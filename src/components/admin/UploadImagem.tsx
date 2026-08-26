"use client";

import { useId, useState, type ChangeEvent } from "react";

import { uploadImagemAction } from "@/app/admin/(painel)/artigos/actions";
import { MAX_UPLOAD_SIZE } from "@/lib/constants/site";

import styles from "./UploadImagem.module.css";

interface UploadImagemProps {
  label: string;
  onUpload: (url: string) => void;
  compact?: boolean;
}

export function UploadImagem({
  label,
  onUpload,
  compact = false,
}: UploadImagemProps) {
  const inputId = useId();
  const [estado, setEstado] = useState<"idle" | "uploading" | "error" | "done">(
    "idle",
  );
  const [mensagem, setMensagem] = useState("");

  async function enviarArquivo(event: ChangeEvent<HTMLInputElement>) {
    const arquivo = event.target.files?.[0];
    if (!arquivo) return;

    const tiposPermitidos = new Set([
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
    ]);
    if (!tiposPermitidos.has(arquivo.type)) {
      setEstado("error");
      setMensagem("Use uma imagem JPEG, PNG, WEBP ou AVIF.");
      event.target.value = "";
      return;
    }
    if (arquivo.size <= 0 || arquivo.size > MAX_UPLOAD_SIZE) {
      setEstado("error");
      setMensagem("A imagem deve possuir no máximo 8 MB.");
      event.target.value = "";
      return;
    }

    setEstado("uploading");
    setMensagem("Upload em andamento...");
    const formData = new FormData();
    formData.append("arquivo", arquivo);
    try {
      const resultado = await uploadImagemAction(formData);

      if (!resultado.sucesso || !resultado.dados) {
        setEstado("error");
        setMensagem(resultado.mensagem);
        return;
      }

      onUpload(resultado.dados.url);
      setEstado("done");
      setMensagem(`${arquivo.name} enviado com sucesso.`);
    } catch {
      setEstado("error");
      setMensagem("Não foi possível enviar a imagem. Tente novamente.");
    } finally {
      event.target.value = "";
    }
  }

  return (
    <div
      className={`${styles.wrapper} ${compact ? styles.compact : ""}`}
      aria-busy={estado === "uploading"}
    >
      <label className={styles.button} htmlFor={inputId}>
        {estado === "uploading" ? "Enviando imagem..." : label}
      </label>
      <input
        id={inputId}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        onChange={enviarArquivo}
        disabled={estado === "uploading"}
      />
      {mensagem ? (
        <span
          className={estado === "error" ? styles.error : styles.message}
          role="status"
        >
          {mensagem}
        </span>
      ) : null}
    </div>
  );
}
