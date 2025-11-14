export type User = {
  id: string;
  email: string;
  name: string;
  picture?: string;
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

