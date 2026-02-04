import { createClient } from "@supabase/supabase-js"

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error("❌ Supabase credentials not found. Please set VITE_SUPABASE_URL and VITE_SUPABASE_KEY in your .env file or use test mode (VITE_APP_MODE=test)")
}

export const supabase = createClient(supabaseUrl, supabaseKey)
