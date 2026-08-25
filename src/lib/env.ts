interface SupabasePublicConfig {
  url: string;
  publishableKey: string;
}

export function obterSupabasePublicConfig(): SupabasePublicConfig {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    throw new Error("A configuração pública do Supabase não foi definida.");
  }

  return { url, publishableKey };
}

export function obterAdminEmail(): string {
  const adminEmail = process.env.ADMIN_EMAIL;

  if (!adminEmail) {
    throw new Error("O e-mail do administrador não foi definido.");
  }

  return adminEmail.trim().toLowerCase();
}
