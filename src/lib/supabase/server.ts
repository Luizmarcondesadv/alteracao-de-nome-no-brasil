import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

import { obterSupabasePublicConfig } from "@/lib/env";

export async function criarSupabaseServidor() {
  const cookieStore = await cookies();
  const { url, publishableKey } = obterSupabasePublicConfig();

  return createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Server Components não podem persistir cookies; o proxy renova a sessão.
        }
      },
    },
  });
}
