"use client";

import { useState } from "react";

import { criarSupabaseBrowser } from "@/lib/supabase/browser";

import styles from "./LoginGoogle.module.css";

export function LoginGoogle() {
  const [estado, setEstado] = useState<"idle" | "loading" | "error">("idle");

  async function entrarComGoogle() {
    setEstado("loading");
    const supabase = criarSupabaseBrowser();
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
      window.location.origin;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${siteUrl}/auth/callback?next=/admin`,
        queryParams: { prompt: "select_account" },
      },
    });

    if (error) {
      setEstado("error");
    }
  }

  return (
    <div>
      <button
        className={styles.googleButton}
        type="button"
        onClick={entrarComGoogle}
        disabled={estado === "loading"}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M21.6 12.23c0-.71-.06-1.4-.18-2.07H12v3.92h5.38a4.6 4.6 0 0 1-2 3.01v2.54h3.24c1.9-1.75 2.98-4.33 2.98-7.4Z"
          />
          <path
            fill="currentColor"
            d="M12 22c2.7 0 4.97-.9 6.62-2.42l-3.24-2.54c-.9.6-2.05.96-3.38.96-2.61 0-4.82-1.76-5.61-4.13H3.04v2.62A10 10 0 0 0 12 22Z"
          />
          <path
            fill="currentColor"
            d="M6.39 13.87A6 6 0 0 1 6.07 12c0-.65.11-1.28.32-1.87V7.51H3.04A10 10 0 0 0 2 12c0 1.61.39 3.14 1.04 4.49l3.35-2.62Z"
          />
          <path
            fill="currentColor"
            d="M12 6c1.47 0 2.79.51 3.83 1.5l2.87-2.88A9.63 9.63 0 0 0 12 2a10 10 0 0 0-8.96 5.51l3.35 2.62C7.18 7.76 9.39 6 12 6Z"
          />
        </svg>
        {estado === "loading" ? "Abrindo o Google..." : "Continuar com Google"}
      </button>
      {estado === "error" ? (
        <p className={styles.error} role="alert">
          Não foi possível iniciar o login. Tente novamente.
        </p>
      ) : null}
    </div>
  );
}
