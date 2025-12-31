/**
 * Sign Out API Route
 *
 * ELI5: This route handles logging the user out.
 * When they click "Sign Out", their browser comes here,
 * we clear their session, and send them back to login.
 */

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export async function POST() {
  const supabase = await createClient();

  await supabase.auth.signOut();

  redirect('/login');
}
