import Image from "next/image";
import Link from "next/link";

import { sairAction } from "@/app/admin/actions";

import styles from "./AdminNavigation.module.css";

interface AdminNavigationProps {
  email: string;
}

export function AdminNavigation({ email }: AdminNavigationProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/admin">
          <Image
            src="/images/logo-mcds.jpeg"
            alt="MCDS"
            width={94}
            height={76}
            priority
          />
          <span>Painel editorial</span>
        </Link>
        <nav aria-label="Navegação administrativa">
          <Link href="/admin">Dashboard</Link>
          <Link href="/admin/artigos">Artigos</Link>
          <Link href="/admin/artigos/novo">Novo artigo</Link>
        </nav>
        <div className={styles.account}>
          <span>{email}</span>
          <form action={sairAction}>
            <button type="submit">Sair</button>
          </form>
        </div>
      </div>
    </header>
  );
}
