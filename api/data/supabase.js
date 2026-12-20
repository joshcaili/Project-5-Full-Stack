import { createClient } from '@supabase/supabase-js';
import { config } from '../config/env.js';

export const supabase = createClient(config.supabaseUrl, config.supabaseSecretKey);

export function clientForReader(token) {
  return createClient(config.supabaseUrl, config.supabasePublishableKey, {
    global: { headers: { Authorization: 'Bearer ' + token } },
    auth: { persistSession: false, autoRefreshToken: false }
  });
}
