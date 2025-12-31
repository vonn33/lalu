/**
 * Supabase Server Client Configuration
 *
 * ELI5: This file creates a Supabase "helper" that works on the server.
 * Server clients can read cookies to know who's logged in, and they
 * run in a secure environment where secrets are safe.
 *
 * IMPORTANT: This client should only be used in Server Components,
 * Server Actions, and Route Handlers.
 */

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

/**
 * Creates a Supabase client for server-side operations.
 *
 * This function reads and writes cookies to maintain user sessions.
 * The cookie handling is required for Next.js App Router compatibility.
 *
 * @returns Promise resolving to a configured Supabase server client
 */
export async function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Missing Supabase environment variables. ' +
      'Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY ' +
      'to your .env.local file.'
    );
  }

  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      /**
       * Gets all cookies from the request.
       * Used by Supabase to read the session token.
       */
      getAll() {
        return cookieStore.getAll();
      },

      /**
       * Sets cookies on the response.
       * Used by Supabase to store/update session tokens.
       *
       * Note: We wrap in try-catch because this may be called from
       * a Server Component where cookies are read-only.
       */
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // This is expected when called from a Server Component.
          // The middleware will handle cookie updates instead.
        }
      },
    },
  });
}
