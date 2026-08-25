"use client";

import { useEffect } from "react";

import styles from "./error.module.css";

interface PublicErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function PublicError({ error, reset }: PublicErrorProps) {
  useEffect(() => {
    reportError(error);
  }, [error]);

  return (
    <section className={styles.errorBox}>
      <h1>Não foi possível carregar este conteúdo.</h1>
      <p>Tente novamente em alguns instantes.</p>
      <button type="button" onClick={reset}>
        Recarregar conteúdo
      </button>
    </section>
  );
}
