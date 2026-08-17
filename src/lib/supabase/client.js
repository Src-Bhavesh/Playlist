"use client";
import { createBrowserClient } from "@supabase/ssr";

/**
 * Supabase client for use in Client Components. Uses the public
 * anon/publishable key only — this file is safe to ship to the browser.
 * NEVER put the service_role key here or in any NEXT_PUBLIC_* variable.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
