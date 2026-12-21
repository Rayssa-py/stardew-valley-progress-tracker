import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://zhdxkxowjwdbawthajzf.supabase.co";
const SUPABASE_KEY = "sb_publishable_CyHS8BhotTZWse7BY5QZNw_BCWLzIx4";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY,
    {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
        }
    }
);