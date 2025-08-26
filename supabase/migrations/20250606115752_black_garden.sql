/*
  # Create tasks table

  1. New Tables
    - `tasks`
      - `id` (uuid, primary key)
      - `title` (text, required)
      - `description` (text, required)
      - `type` (text, required)
      - `reward` (bigint, required)
      - `estimated_time` (text)
      - `requirement_text` (text)
      - `steps` (jsonb array)
      - `status` (text, default 'available')
      - `completed_by` (integer, default 0)
      - `max_completions` (integer, default -1)
      - `tier` (text, default 'free')
      - `url` (text, optional)
      - `expires_at` (timestamptz, optional)
      - `is_active` (boolean, default true)
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())

  2. Security
    - Enable RLS on `tasks` table
    - Add policy for public read access to active tasks
    - Add policy for admin-only write access
*/

CREATE TABLE IF NOT EXISTS tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  type text NOT NULL,
  reward bigint NOT NULL,
  estimated_time text DEFAULT '5 mins',
  requirement_text text DEFAULT 'Complete the task as described',
  steps jsonb DEFAULT '[]'::jsonb,
  status text DEFAULT 'available',
  completed_by integer DEFAULT 0,
  max_completions integer DEFAULT -1,
  tier text DEFAULT 'free',
  url text,
  expires_at timestamptz,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Allow public read access to active tasks
CREATE POLICY "Anyone can view active tasks"
  ON tasks
  FOR SELECT
  USING (is_active = true);

-- Allow authenticated users to view all tasks (for admin)
CREATE POLICY "Authenticated users can view all tasks"
  ON tasks
  FOR SELECT
  TO authenticated
  USING (true);

-- Allow admin users to insert tasks
CREATE POLICY "Admin users can insert tasks"
  ON tasks
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.role = 'admin'
    )
  );

-- Allow admin users to update tasks
CREATE POLICY "Admin users can update tasks"
  ON tasks
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.role = 'admin'
    )
  );

-- Allow admin users to delete tasks
CREATE POLICY "Admin users can delete tasks"
  ON tasks
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.role = 'admin'
    )
  );

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE OR REPLACE TRIGGER update_tasks_updated_at
  BEFORE UPDATE ON tasks
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();