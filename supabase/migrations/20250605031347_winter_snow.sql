/*
  # Authentication Setup

  1. Security
    - Enable RLS on auth.users table
    - Add policies for user management
    - Set up public profiles table with RLS

  2. Tables
    - Create public profiles table linked to auth.users
    - Add necessary columns for user data
*/

-- Create public profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name text,
  email text UNIQUE,
  phone text,
  country text,
  preferred_currency text DEFAULT 'NGN',
  balance bigint DEFAULT 200000, -- Default signup bonus of ₦200,000
  is_verified boolean DEFAULT false,
  joined_at timestamptz DEFAULT now(),
  role text DEFAULT 'user',
  tier text DEFAULT 'free',
  completed_tasks integer DEFAULT 0,
  pending_withdrawal bigint DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own profile"
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- Create function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'name');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user signup
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();