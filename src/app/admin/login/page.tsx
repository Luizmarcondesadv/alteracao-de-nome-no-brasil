import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { LoginGoogle } from "@/components/admin/LoginGoogle";
import { obterAdministrador } from "@/lib/auth/admin";

import styles from "./page.module.css";

interface LoginPageProps {
  searchParams: Promise<{ erro?: string }>;
}

const mensagensErro: Record<string, string> = {
  unauthorized:
    "Esta Conta Google não possui autorização para acessar o painel.",
  oauth:
    "O login não pôde ser concluído. Verifique a configuração do Google no Supabase.",
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const administrador = await obterAdministrador();
  if (administrador) {
    redirect("/admin");
  }

  const { erro } = await searchParams;

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <Image
          className={styles.logo}
          src="/images/logo-mcds.jpeg"
          alt="MCDS Marcondes Advocacia"
          width={157}
          height={127}
          priority
        />
        <p className={styles.label}>PAINEL EDITORIAL</p>
        <h1>Acesso administrativo</h1>
        <p className={styles.description}>
          Entre com a Conta Google autorizada para gerenciar os artigos do site.
        </p>
        {erro ? (
          <p className={styles.alert} role="alert">
            {mensagensErro[erro] ?? "Não foi possível concluir o acesso."}
          </p>
        ) : null}
        <LoginGoogle />
        <Link className={styles.back} href="/">
          Voltar para o site
        </Link>
      </section>
    </main>
  );
}
