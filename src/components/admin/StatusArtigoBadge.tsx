import { artigoEstaDisponivelPublicamente } from "@/lib/utils/artigos";
import type { Artigo } from "@/types/artigo";

import styles from "./StatusArtigoBadge.module.css";

interface StatusArtigoBadgeProps {
  artigo: Artigo;
}

export function StatusArtigoBadge({ artigo }: StatusArtigoBadgeProps) {
  const foiPublicadoAutomaticamente =
    artigo.status === "programado" && artigoEstaDisponivelPublicamente(artigo);
  const label = foiPublicadoAutomaticamente
    ? "Publicado (programado)"
    : artigo.status === "publicado"
      ? "Publicado"
      : artigo.status === "programado"
        ? "Programado"
        : "Rascunho";

  return (
    <span
      className={`${styles.badge} ${styles[foiPublicadoAutomaticamente ? "publicado" : artigo.status]}`}
    >
      {label}
    </span>
  );
}
