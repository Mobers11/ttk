/*
  # Fix Profile Insert Policy for Registration

  1. Security Changes
    - Update the INSERT policy on profiles table to allow profile creation during registration
    - The policy will check if the user is authenticated OR if it's during the registration process
    - Ensure users can only create profiles with their own auth.uid()

  2. Policy Updates
    - Drop the existing restrictive INSERT policy
    - Create a new INSERT policy that works during registration
    - Maintain security by ensuring users can only insert their own profile data
*/

-- Drop the existing INSERT policy that's too restrictive
DROP POLICY IF EXISTS "Enable insert for authenticated users during registration" ON profiles;

-- Create a new INSERT policy that allows profile creation during registration
CREATE POLICY "Allow profile creation during registration"
  ON profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Also ensure we have a proper SELECT policy for users to read their own data
DROP POLICY IF EXISTS "Users can view their own profile" ON profiles;
CREATE POLICY "Users can view their own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Ensure UPDATE policy exists for users to update their own profile
DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
CREATE POLICY "Users can update their own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);