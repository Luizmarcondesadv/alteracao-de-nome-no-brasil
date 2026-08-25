import Link from "next/link";

import { StatusArtigoBadge } from "@/components/admin/StatusArtigoBadge";
import { artigoEstaDisponivelPublicamente } from "@/lib/utils/artigos";
import { formatarDataHora } from "@/lib/utils/formatarData";
import { buscarArtigosAdmin } from "@/services/artigos/consultasAdmin";

import styles from "./Dashboard.module.css";

export default async function DashboardPage() {
  const artigos = await buscarArtigosAdmin();
  const totalPublicados = artigos.filter(
    artigoEstaDisponivelPublicamente,
  ).length;
  const totalRascunhos = artigos.filter(
    (artigo) => artigo.status === "rascunho",
  ).length;
  const totalProgramados = artigos.filter(
    (artigo) =>
      artigo.status === "programado" &&
      !artigoEstaDisponivelPublicamente(artigo),
  ).length;
  const recentes = artigos.slice(0, 6);

  return (
    <>
      <header className={styles.pageHeader}>
        <div>
          <p>VISÃO GERAL</p>
          <h1>Dashboard</h1>
        </div>
        <Link className={styles.primaryButton} href="/admin/artigos/novo">
          Novo artigo
        </Link>
      </header>
      <section className={styles.metrics} aria-label="Resumo dos artigos">
        <article className={styles.metric}>
          <span>Total de artigos</span>
          <strong>{artigos.length}</strong>
        </article>
        <article className={styles.metric}>
          <span>Publicados</span>
          <strong>{totalPublicados}</strong>
        </article>
        <article className={styles.metric}>
          <span>Rascunhos</span>
          <strong>{totalRascunhos}</strong>
        </article>
        <article className={styles.metric}>
          <span>Programados</span>
          <strong>{totalProgramados}</strong>
        </article>
      </section>
      <section>
        <div className={styles.recentHeader}>
          <h2>Artigos recentes</h2>
          <Link href="/admin/artigos">Gerenciar artigos</Link>
        </div>
        {recentes.length ? (
          <ul className={styles.recentList}>
            {recentes.map((artigo) => (
              <li key={artigo.id}>
                <div className={styles.recentTitle}>
                  <Link href={`/admin/artigos/${artigo.id}`}>
                    {artigo.titulo || "Artigo sem título"}
                  </Link>
                  <p>Atualizado em {formatarDataHora(artigo.updatedAt)}</p>
                </div>
                <StatusArtigoBadge artigo={artigo} />
                <Link
                  className={styles.secondaryButton}
                  href={`/admin/artigos/${artigo.id}`}
                >
                  Editar
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.empty}>
            <p>Nenhum artigo criado ainda.</p>
            <Link href="/admin/artigos/novo">Criar o primeiro artigo</Link>
          </div>
        )}
      </section>
    </>
  );
}
