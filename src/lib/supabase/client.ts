/**
 * Supabase Browser Client Configuration
 *
 * ELI5: This file creates a Supabase "helper" that works in the browser.
 * The browser client is used for things like logging in, fetching data
 * on the client side, and real-time updates.
 *
 * IMPORTANT: This client should only be used in Client Components
 * (files with 'use client' at the top).
 */

import { createBrowserClient } from '@supabase/ssr';

/**
 * Creates and returns a Supabase client for browser-side operations.
 *
 * Why a function? React may call this multiple times, so we create
 * a fresh client each time. Supabase handles deduplication internally.
 *
 * @returns Supabase client configured for browser use
 */
export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Missing Supabase environment variables. ' +
      'Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY ' +
      'to your .env.local file.'
    );
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
