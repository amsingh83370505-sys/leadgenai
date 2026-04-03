import { createClient } from '@supabase/supabase-js';

// Fallback to empty strings so the app doesn't crash during build if keys are missing
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://fake-supabase-url.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'fake-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
