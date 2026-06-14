import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials missing. Database features will not work.');
}

/**
 * Standard Supabase client for public data or server-side use.
 */
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
);

/**
 * Creates a Supabase client with the Clerk JWT token for authenticated requests.
 * Use this in client components when you need to perform RLS-protected operations.
 *
 * @param clerkToken The JWT token obtained via useAuth().getToken({ template: 'supabase' })
 */
export const createClerkSupabaseClient = (clerkToken: string) => {
  return createClient(
    supabaseUrl || 'https://placeholder.supabase.co',
    supabaseAnonKey || 'placeholder-key',
    {
      global: {
        headers: {
          Authorization: `Bearer ${clerkToken}`,
        },
      },
    }
  );
};
