import { createClient } from '@supabase/supabase-js';
// Server only. Never give these variables a NEXT_PUBLIC_ prefix.
export const db = () => createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY);
