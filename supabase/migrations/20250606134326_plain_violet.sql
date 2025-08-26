/*
  # Fix profiles table RLS policy for registration

  1. Security Changes
    - Drop the existing restrictive INSERT policy that prevents registration
    - Create a new INSERT policy that allows profile creation during registration
    - The policy allows INSERT when the user ID matches the authenticated user OR when creating a new profile during signup

  2. Policy Details
    - Allows authenticated users to insert their own profile (auth.uid() = id)
    - This fixes the registration flow where users need to create their profile after auth signup
*/

-- Drop the existing restrictive INSERT policy
DROP POLICY IF EXISTS "Allow insert for authenticated users" ON profiles;

-- Create a new INSERT policy that allows profile creation during registration
CREATE POLICY "Enable insert for authenticated users during registration"
  ON profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Ensure the SELECT policy allows users to read their own profile
DROP POLICY IF EXISTS "Users can view their own profile" ON profiles;
CREATE POLICY "Users can view their own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Ensure the UPDATE policy allows users to update their own profile
DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
CREATE POLICY "Users can update their own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);