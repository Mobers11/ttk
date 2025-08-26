/*
  # Fix RLS policies for profiles table - FINAL FIX

  1. Security Changes
    - Drop ALL existing policies on profiles table
    - Create comprehensive policies for all operations
    - Ensure proper authentication flow for user registration

  2. Policy Details
    - INSERT: Allow authenticated users to insert their own profile
    - SELECT: Allow users to view their own profile
    - UPDATE: Allow users to update their own profile
    - All policies use auth.uid() = id for proper authentication
*/

-- Drop ALL existing policies on profiles table to start fresh
DROP POLICY IF EXISTS "Users can view their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;

-- Ensure RLS is enabled
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Create INSERT policy for authenticated users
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

-- Verify policies are created correctly
DO $$
BEGIN
  -- Check INSERT policy
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' 
    AND policyname = 'Allow insert for authenticated users'
    AND cmd = 'INSERT'
  ) THEN
    RAISE EXCEPTION 'INSERT policy was not created successfully';
  END IF;
  
  -- Check SELECT policy
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' 
    AND policyname = 'Users can view their own profile'
    AND cmd = 'SELECT'
  ) THEN
    RAISE EXCEPTION 'SELECT policy was not created successfully';
  END IF;
  
  -- Check UPDATE policy
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' 
    AND policyname = 'Users can update their own profile'
    AND cmd = 'UPDATE'
  ) THEN
    RAISE EXCEPTION 'UPDATE policy was not created successfully';
  END IF;
  
  RAISE NOTICE 'All RLS policies created successfully!';
END $$;