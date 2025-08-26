/*
  # Fix currency schema and RLS policies

  1. Schema Updates
    - Ensure preferred_currency column exists with correct default
    - Update any missing columns for proper user profile support
    - Fix column types and constraints

  2. Security
    - Clean up and recreate RLS policies
    - Ensure INSERT policy works for registration
    - Add proper SELECT and UPDATE policies

  3. Data Integrity
    - Set proper defaults for all columns
    - Ensure currency column has valid default value
*/

-- First, let's ensure the profiles table has all required columns
DO $$
BEGIN
  -- Check if preferred_currency column exists, if not add it
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'preferred_currency'
  ) THEN
    ALTER TABLE profiles ADD COLUMN preferred_currency text DEFAULT 'NGN';
    RAISE NOTICE 'Added preferred_currency column';
  END IF;

  -- Ensure balance column exists with proper default
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'balance'
  ) THEN
    ALTER TABLE profiles ADD COLUMN balance bigint DEFAULT 200000;
    RAISE NOTICE 'Added balance column';
  END IF;

  -- Ensure role column exists with proper default
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'role'
  ) THEN
    ALTER TABLE profiles ADD COLUMN role text DEFAULT 'user';
    RAISE NOTICE 'Added role column';
  END IF;

  -- Ensure tier column exists with proper default
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'tier'
  ) THEN
    ALTER TABLE profiles ADD COLUMN tier text DEFAULT 'free';
    RAISE NOTICE 'Added tier column';
  END IF;

  -- Ensure is_verified column exists with proper default
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'is_verified'
  ) THEN
    ALTER TABLE profiles ADD COLUMN is_verified boolean DEFAULT false;
    RAISE NOTICE 'Added is_verified column';
  END IF;

  -- Ensure completed_tasks column exists with proper default
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'completed_tasks'
  ) THEN
    ALTER TABLE profiles ADD COLUMN completed_tasks integer DEFAULT 0;
    RAISE NOTICE 'Added completed_tasks column';
  END IF;

  -- Ensure pending_withdrawal column exists with proper default
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'pending_withdrawal'
  ) THEN
    ALTER TABLE profiles ADD COLUMN pending_withdrawal bigint DEFAULT 0;
    RAISE NOTICE 'Added pending_withdrawal column';
  END IF;

  -- Ensure country column exists
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'country'
  ) THEN
    ALTER TABLE profiles ADD COLUMN country text;
    RAISE NOTICE 'Added country column';
  END IF;

  -- Ensure phone column exists
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'phone'
  ) THEN
    ALTER TABLE profiles ADD COLUMN phone text;
    RAISE NOTICE 'Added phone column';
  END IF;

  -- Ensure joined_at column exists with proper default
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'joined_at'
  ) THEN
    ALTER TABLE profiles ADD COLUMN joined_at timestamptz DEFAULT now();
    RAISE NOTICE 'Added joined_at column';
  END IF;

  -- Ensure updated_at column exists with proper default
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'updated_at'
  ) THEN
    ALTER TABLE profiles ADD COLUMN updated_at timestamptz DEFAULT now();
    RAISE NOTICE 'Added updated_at column';
  END IF;
END $$;

-- Update column defaults to ensure they're correct
ALTER TABLE profiles ALTER COLUMN preferred_currency SET DEFAULT 'NGN';
ALTER TABLE profiles ALTER COLUMN balance SET DEFAULT 200000;
ALTER TABLE profiles ALTER COLUMN role SET DEFAULT 'user';
ALTER TABLE profiles ALTER COLUMN tier SET DEFAULT 'free';
ALTER TABLE profiles ALTER COLUMN is_verified SET DEFAULT false;
ALTER TABLE profiles ALTER COLUMN completed_tasks SET DEFAULT 0;
ALTER TABLE profiles ALTER COLUMN pending_withdrawal SET DEFAULT 0;
ALTER TABLE profiles ALTER COLUMN joined_at SET DEFAULT now();
ALTER TABLE profiles ALTER COLUMN updated_at SET DEFAULT now();

-- Clean up ALL existing policies to start fresh
DROP POLICY IF EXISTS "Users can view their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;
DROP POLICY IF EXISTS "Allow insert for authenticated users" ON profiles;

-- Ensure RLS is enabled
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Create the CRITICAL INSERT policy for registration
CREATE POLICY "Allow insert for authenticated users"
  ON profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create SELECT policy for users to view their own profile
CREATE POLICY "Users can view their own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Create UPDATE policy for users to update their own profile
CREATE POLICY "Users can update their own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- Create or replace the updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for updated_at
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Verify everything is set up correctly
DO $$
BEGIN
  -- Check that all required columns exist
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'preferred_currency') THEN
    RAISE EXCEPTION 'CRITICAL: preferred_currency column missing!';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'balance') THEN
    RAISE EXCEPTION 'CRITICAL: balance column missing!';
  END IF;

  -- Check that INSERT policy exists
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' 
    AND policyname = 'Allow insert for authenticated users'
    AND cmd = 'INSERT'
  ) THEN
    RAISE EXCEPTION 'CRITICAL: INSERT policy missing - registration will fail!';
  END IF;

  -- Check that SELECT policy exists
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' 
    AND policyname = 'Users can view their own profile'
    AND cmd = 'SELECT'
  ) THEN
    RAISE EXCEPTION 'CRITICAL: SELECT policy missing!';
  END IF;

  -- Check that UPDATE policy exists
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' 
    AND policyname = 'Users can update their own profile'
    AND cmd = 'UPDATE'
  ) THEN
    RAISE EXCEPTION 'CRITICAL: UPDATE policy missing!';
  END IF;

  RAISE NOTICE '✅ SUCCESS: All schema updates and RLS policies are correctly configured!';
  RAISE NOTICE '✅ Currency support is now fully enabled in the database!';
  RAISE NOTICE '✅ Registration should work without RLS errors!';
END $$;