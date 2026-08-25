import { createClient } from "@supabase/supabase-js";

import { obterSupabasePublicConfig } from "@/lib/env";

export function criarSupabasePublico() {
  const { url, publishableKey } = obterSupabasePublicConfig();

  return createClient(url, publishableKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
