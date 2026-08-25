import Link from "next/link";

import { AcoesArtigo } from "@/components/admin/AcoesArtigo";
import { StatusArtigoBadge } from "@/components/admin/StatusArtigoBadge";
import { formatarDataHora } from "@/lib/utils/formatarData";
import { buscarArtigosAdmin } from "@/services/artigos/consultasAdmin";
import type { StatusArtigo } from "@/types/artigo";

import dashboardStyles from "../Dashboard.module.css";
import styles from "./page.module.css";

interface GerenciarArtigosPageProps {
  searchParams: Promise<{ busca?: string; status?: string }>;
}

const statusValidos = new Set(["todos", "publicado", "rascunho", "programado"]);

export default async function GerenciarArtigosPage({
  searchParams,
}: GerenciarArtigosPageProps) {
  const params = await searchParams;
  const status = statusValidos.has(params.status ?? "")
    ? params.status
    : "todos";
  const artigos = await buscarArtigosAdmin({
    busca: params.busca,
    status: status as StatusArtigo | "todos",
  });
  const filtros = [
    ["todos", "Todos"],
    ["publicado", "Publicados"],
    ["rascunho", "Rascunhos"],
    ["programado", "Programados"],
  ];

  return (
    <>
      <header className={dashboardStyles.listHeader}>
        <div>
          <p>CMS</p>
          <h1>Gerenciar artigos</h1>
        </div>
        <Link
          className={dashboardStyles.primaryButton}
          href="/admin/artigos/novo"
        >
          Novo artigo
        </Link>
      </header>
      <div className={styles.controls}>
        <nav className={styles.filters} aria-label="Filtrar por status">
          {filtros.map(([valor, label]) => (
            <Link
              className={status === valor ? styles.activeFilter : undefined}
              href={`/admin/artigos?status=${valor}`}
              key={valor}
            >
              {label}
            </Link>
          ))}
        </nav>
        <form className={styles.search} action="/admin/artigos">
          <input type="hidden" name="status" value={status ?? "todos"} />
          <label className="srOnly" htmlFor="busca-artigo">
            Pesquisar por título
          </label>
          <input
            id="busca-artigo"
            name="busca"
            type="search"
            defaultValue={params.busca}
            placeholder="Pesquisar por título"
          />
          <button type="submit">Pesquisar</button>
        </form>
      </div>
      {artigos.length ? (
        <div className={styles.tableWrapper}>
          <table>
            <thead>
              <tr>
                <th>Título</th>
                <th>Status</th>
                <th>Publicação</th>
                <th>Atualização</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {artigos.map((artigo) => (
                <tr key={artigo.id}>
                  <td>
                    <strong>{artigo.titulo || "Artigo sem título"}</strong>
                    <span>/{artigo.slug}</span>
                  </td>
                  <td>
                    <StatusArtigoBadge artigo={artigo} />
                  </td>
                  <td>{formatarDataHora(artigo.dataPublicacao)}</td>
                  <td>{formatarDataHora(artigo.updatedAt)}</td>
                  <td>
                    <AcoesArtigo artigo={artigo} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className={styles.empty}>
          <p>Nenhum artigo encontrado com os filtros atuais.</p>
          <Link href="/admin/artigos">Limpar filtros</Link>
        </div>
      )}
    </>
  );
}
