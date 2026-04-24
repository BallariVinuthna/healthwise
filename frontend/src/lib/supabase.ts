// Supabase Client Configuration
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ulwzhysevswnfxyrsotn.supabase.co';
const supabaseAnonKey = 'sb_publishable_mOjjdvbdSV0TP-vm5UlCZQ_vF2WZKM4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true
    }
});

export default supabase;
