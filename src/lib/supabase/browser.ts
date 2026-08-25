import { createBrowserClient } from "@supabase/ssr";

import { obterSupabasePublicConfig } from "@/lib/env";

export function criarSupabaseBrowser() {
  const { url, publishableKey } = obterSupabasePublicConfig();
  return createBrowserClient(url, publishableKey);
}
