import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabaseAnonKey = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;

export const hasLiveSupabase = Boolean(
  supabaseUrl &&
  supabaseUrl !== "https://your-project.supabase.co" &&
  (supabaseServiceKey || supabaseAnonKey)
);

export const supabaseAdmin = hasLiveSupabase
  ? createClient(supabaseUrl, supabaseServiceKey || supabaseAnonKey, {
      auth: { persistSession: false },
    })
  : null;

export const supabaseClient = hasLiveSupabase
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

if (hasLiveSupabase) {
  console.log("✅ Supabase admin client connected to live project:", supabaseUrl);
} else {
  console.log("ℹ️ Supabase credentials unconfigured. Express API running with resilient memory datastore for development mode.");
}
