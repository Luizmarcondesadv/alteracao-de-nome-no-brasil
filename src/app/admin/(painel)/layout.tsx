import type { ReactNode } from "react";

import { AdminNavigation } from "@/components/admin/AdminNavigation";
import { exigirAdministrador } from "@/lib/auth/admin";

import styles from "./AdminLayout.module.css";

interface PainelLayoutProps {
  children: ReactNode;
}

export const dynamic = "force-dynamic";

export default async function PainelLayout({ children }: PainelLayoutProps) {
  const { usuario } = await exigirAdministrador();

  return (
    <div className={styles.shell}>
      <AdminNavigation email={usuario.email ?? "Administrador"} />
      <main className={styles.main}>{children}</main>
    </div>
  );
}
