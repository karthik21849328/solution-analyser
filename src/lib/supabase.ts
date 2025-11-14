import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};

export type AnalysisSession = {
  id: string;
  user_id: string;
  grade: string;
  topic: string;
  question_paper_url: string | null;
  solution_paper_url: string | null;
  created_at: string;
  updated_at: string;
};

export type QuestionAnalysis = {
  id: string;
  session_id: string;
  question_number: number;
  student_answer: string;
  ai_analysis: string;
  complete_answer: string;
  created_at: string;
};
