// utils/supabaseClient.js
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://zwqiodgaqntpqftvpkqh.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp3cWlvZGdhcW50cHFmdHZwa3FoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2NDgwMTcsImV4cCI6MjA3NzIyNDAxN30.sKbRy2z8Ywp0GPXBte57Q-XXziL55oBKbACx53wYzvo";

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  // In dev you might want to fail loudly so you don't waste time debugging.
  // You may optionally allow mock-mode (see below) so the app still runs.
  console.warn(
    "Supabase env vars not found. Ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set."
  );
}

export const supabase = createClient(
  SUPABASE_URL ?? "",
  SUPABASE_ANON_KEY ?? ""
);
export default supabase;
