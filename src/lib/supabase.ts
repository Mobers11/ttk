import { createClient } from '@supabase/supabase-js';
import type { Database } from '../types/supabase';

// Get environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Check if we have valid configuration
const hasValidConfig = supabaseUrl && 
                     supabaseAnonKey && 
                     supabaseUrl !== '' && 
                     supabaseAnonKey !== '' &&
                     supabaseUrl.startsWith('https://') &&
                     supabaseUrl.includes('.supabase.co');

// Create Supabase client only if we have valid config
export const supabase = hasValidConfig ? createClient<Database>(
  supabaseUrl, 
  supabaseAnonKey,
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
      flowType: 'pkce',
      storage: window.localStorage,
      storageKey: 'taskafrik-auth-token',
      debug: false
    },
    global: {
      headers: {
        'X-Client-Info': 'taskafrik-web'
      }
    },
    db: {
      schema: 'public'
    }
  }
) : null;

// Export config status
export const supabaseConfigured = hasValidConfig;
export { hasValidConfig as supabaseConnected };

// Simple connection test (non-blocking)
if (hasValidConfig && supabase) {
  // Test connection in background without blocking app
  setTimeout(() => {
    supabase.from('profiles').select('count').limit(1).then(({ error }) => {
      if (!error) {
        console.log('✅ Supabase connected');
      }
    }).catch(() => {
      // Silent fail - don't block app
    });
  }, 2000);
}