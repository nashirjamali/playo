import { createClient } from "@supabase/supabase-js"

import { env } from "./env.js"

// Data queries always run as service_role. This client's headers must never
// be touched by any auth.* call that establishes a session (signUp,
// signInWithPassword, getUser(token), ...) — supabase-js mutates the calling
// client's global Authorization header when a session is set, which would
// silently downgrade every subsequent .from() call on this instance to run
// as that user instead of service_role.
export const supabase = createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

// Session-establishing auth calls (signUp, signInWithPassword, getUser,
// admin.signOut) must use a throwaway client per call, not a shared
// singleton — the mutation described above would otherwise leak across
// concurrent requests handled by the same process.
export function createAuthClient() {
  return createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}
