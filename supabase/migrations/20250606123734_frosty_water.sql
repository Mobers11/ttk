/*
  # Fix profiles table INSERT policy

  1. Security Changes
    - Drop the existing INSERT policy that uses incorrect uid() function
    - Create new INSERT policy using correct auth.uid() function
    - Ensure users can insert their own profile data during registration

  This fixes the RLS violation error that prevents new user registration.
*/

-- Drop the existing INSERT policy
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;

-- Create the correct INSERT policy using auth.uid()
CREATE POLICY "Users can insert their own profile"
  ON profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);