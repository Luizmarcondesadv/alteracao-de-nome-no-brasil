import { NextResponse, type NextRequest } from "next/server";

import { obterAdminEmail } from "@/lib/env";
import { criarSupabaseServidor } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const nextParam = request.nextUrl.searchParams.get("next");
  const destino = nextParam?.startsWith("/admin") ? nextParam : "/admin";

  if (!code) {
    return NextResponse.redirect(
      new URL("/admin/login?erro=oauth", request.url),
    );
  }

  const supabase = await criarSupabaseServidor();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return NextResponse.redirect(
      new URL("/admin/login?erro=oauth", request.url),
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email || user.email.toLowerCase() !== obterAdminEmail()) {
    await supabase.auth.signOut();
    return NextResponse.redirect(
      new URL("/admin/login?erro=unauthorized", request.url),
    );
  }

  return NextResponse.redirect(new URL(destino, request.url));
}
