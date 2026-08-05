import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

// Client for Auth (Signup/Login)
export const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// Admin Client
export const supabaseAdmin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);