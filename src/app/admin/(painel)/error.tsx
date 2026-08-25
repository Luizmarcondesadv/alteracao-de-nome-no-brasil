"use client";

import { useEffect } from "react";

import styles from "./error.module.css";

interface AdminErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function AdminError({ error, reset }: AdminErrorProps) {
  useEffect(() => {
    reportError(error);
  }, [error]);

  return (
    <section className={styles.errorBox}>
      <h1>Não foi possível carregar o painel.</h1>
      <p>
        Confira se a migração do Supabase foi aplicada e tente novamente.
        Nenhuma alteração foi realizada.
      </p>
      <button type="button" onClick={reset}>
        Tentar novamente
      </button>
    </section>
  );
}
