/*
  # Fix RLS policies for profiles table - FINAL SOLUTION

  1. Security Changes
    - Drop all existing policies to start fresh
    - Create proper INSERT policy for authenticated users
    - Create SELECT and UPDATE policies for user's own data
    - Ensure all policies use correct auth.uid() function

  2. Policy Details
    - INSERT: Allow authenticated users to insert their own profile (auth.uid() = id)
    - SELECT: Allow users to view their own profile (auth.uid() = id)
    - UPDATE: Allow users to update their own profile (auth.uid() = id)

  This migration ensures that new user registration works without RLS violations.
*/

-- Drop ALL existing policies on profiles table to start fresh
DROP POLICY IF EXISTS "Users can view their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;
DROP POLICY IF EXISTS "Allow insert for authenticated users" ON profiles;

-- Ensure RLS is enabled
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Create INSERT policy for authenticated users (CRITICAL for registration)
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

-- Verify all policies are created correctly
DO $$
BEGIN
  -- Check INSERT policy exists
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' 
    AND policyname = 'Allow insert for authenticated users'
    AND cmd = 'INSERT'
  ) THEN
    RAISE EXCEPTION 'CRITICAL: INSERT policy was not created - registration will fail!';
  END IF;
  
  -- Check SELECT policy exists
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' 
    AND policyname = 'Users can view their own profile'
    AND cmd = 'SELECT'
  ) THEN
    RAISE EXCEPTION 'SELECT policy was not created';
  END IF;
  
  -- Check UPDATE policy exists
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' 
    AND policyname = 'Users can update their own profile'
    AND cmd = 'UPDATE'
  ) THEN
    RAISE EXCEPTION 'UPDATE policy was not created';
  END IF;
  
  RAISE NOTICE 'SUCCESS: All RLS policies created successfully! Registration should now work.';
END $$;