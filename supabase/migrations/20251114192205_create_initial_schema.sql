/*
  # Initial Schema for CAS Classes AI Studio

  ## Overview
  Creates the database structure for the educational assessment platform where teachers can upload question/solution papers and get AI-powered analysis for student assessments.

  ## New Tables
  
  ### 1. `profiles`
  Stores user profile information linked to auth.users
  - `id` (uuid, primary key) - References auth.users
  - `email` (text) - User's email address
  - `full_name` (text) - User's display name
  - `avatar_url` (text) - Profile picture URL
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last profile update

  ### 2. `analysis_sessions`
  Stores each analysis session with uploaded papers
  - `id` (uuid, primary key) - Unique session identifier
  - `user_id` (uuid, foreign key) - References profiles(id)
  - `grade` (text) - Selected grade level
  - `topic` (text) - Selected mathematical topic
  - `question_paper_url` (text) - Storage path for question paper
  - `solution_paper_url` (text) - Storage path for solution paper
  - `created_at` (timestamptz) - Session creation time
  - `updated_at` (timestamptz) - Last session update

  ### 3. `question_analyses`
  Stores individual question analysis results
  - `id` (uuid, primary key) - Unique analysis identifier
  - `session_id` (uuid, foreign key) - References analysis_sessions(id)
  - `question_number` (integer) - Question number
  - `student_answer` (text) - Student's submitted answer
  - `ai_analysis` (text) - AI-generated analysis
  - `complete_answer` (text) - Complete/correct answer
  - `created_at` (timestamptz) - Analysis creation time

  ## Security
  - RLS enabled on all tables
  - Users can only access their own data
  - Authenticated users required for all operations
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Create analysis_sessions table
CREATE TABLE IF NOT EXISTS analysis_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  grade text NOT NULL,
  topic text NOT NULL,
  question_paper_url text,
  solution_paper_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE analysis_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own sessions"
  ON analysis_sessions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own sessions"
  ON analysis_sessions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own sessions"
  ON analysis_sessions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own sessions"
  ON analysis_sessions FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create question_analyses table
CREATE TABLE IF NOT EXISTS question_analyses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL REFERENCES analysis_sessions(id) ON DELETE CASCADE,
  question_number integer NOT NULL,
  student_answer text NOT NULL DEFAULT '',
  ai_analysis text NOT NULL DEFAULT '',
  complete_answer text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE question_analyses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view analyses for own sessions"
  ON question_analyses FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM analysis_sessions
      WHERE analysis_sessions.id = question_analyses.session_id
      AND analysis_sessions.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert analyses for own sessions"
  ON question_analyses FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM analysis_sessions
      WHERE analysis_sessions.id = question_analyses.session_id
      AND analysis_sessions.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update analyses for own sessions"
  ON question_analyses FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM analysis_sessions
      WHERE analysis_sessions.id = question_analyses.session_id
      AND analysis_sessions.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM analysis_sessions
      WHERE analysis_sessions.id = question_analyses.session_id
      AND analysis_sessions.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete analyses for own sessions"
  ON question_analyses FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM analysis_sessions
      WHERE analysis_sessions.id = question_analyses.session_id
      AND analysis_sessions.user_id = auth.uid()
    )
  );

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_analysis_sessions_user_id ON analysis_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_question_analyses_session_id ON question_analyses(session_id);
CREATE INDEX IF NOT EXISTS idx_analysis_sessions_created_at ON analysis_sessions(created_at DESC);