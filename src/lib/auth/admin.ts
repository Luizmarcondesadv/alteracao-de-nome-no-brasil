import "server-only";

import { redirect } from "next/navigation";

import { obterAdminEmail } from "@/lib/env";
import { criarSupabaseServidor } from "@/lib/supabase/server";

export async function obterAdministrador() {
  const supabase = await criarSupabaseServidor();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email || user.email.toLowerCase() !== obterAdminEmail()) {
    return null;
  }

  return { usuario: user, supabase };
}

export async function exigirAdministrador() {
  const administrador = await obterAdministrador();

  if (!administrador) {
    redirect("/admin/login");
  }

  return administrador;
}
