import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string)
  : null;

export type ReviewRow = {
  id: string;
  book_id: string;
  user_id: string;
  pre_read_stage: "beginner" | "intermediate" | "expert";
  rating: number;
  review_text: string | null;
  created_at: string;
  updated_at: string;
};
