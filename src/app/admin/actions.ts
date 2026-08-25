"use server";

import { redirect } from "next/navigation";

import { criarSupabaseServidor } from "@/lib/supabase/server";

export async function sairAction() {
  const supabase = await criarSupabaseServidor();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
