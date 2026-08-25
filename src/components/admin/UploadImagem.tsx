"use client";

import { useId, useState, type ChangeEvent } from "react";

import { uploadImagemAction } from "@/app/admin/(painel)/artigos/actions";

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

    setEstado("uploading");
    setMensagem("Upload em andamento...");
    const formData = new FormData();
    formData.append("arquivo", arquivo);
    const resultado = await uploadImagemAction(formData);

    if (!resultado.sucesso || !resultado.dados) {
      setEstado("error");
      setMensagem(resultado.mensagem);
      event.target.value = "";
      return;
    }

    onUpload(resultado.dados.url);
    setEstado("done");
    setMensagem("Upload concluído.");
    event.target.value = "";
  }

  return (
    <div className={`${styles.wrapper} ${compact ? styles.compact : ""}`}>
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
