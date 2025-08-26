/*
  # Fix profiles table INSERT policy

  1. Security Changes
    - Drop the existing INSERT policy that uses incorrect uid() function
    - Create new INSERT policy using correct auth.uid() function
    - This allows authenticated users to insert their own profile data during registration

  The issue was that the policy was using uid() instead of auth.uid(), which caused
  new user registrations to fail with RLS violations.
*/

-- Drop the existing INSERT policy with incorrect function
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;

-- Create new INSERT policy with correct auth.uid() function
CREATE POLICY "Users can insert their own profile"
  ON profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);