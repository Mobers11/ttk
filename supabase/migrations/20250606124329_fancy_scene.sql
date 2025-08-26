/*
  # Fix profiles table INSERT policy

  1. Security Changes
    - Drop any existing INSERT policies on profiles table
    - Create new INSERT policy with correct auth.uid() function
    - Ensure users can insert their own profile during registration
*/

-- Drop all existing INSERT policies on profiles table
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;

-- Create the correct INSERT policy
CREATE POLICY "Users can insert their own profile"
  ON profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Verify the policy is created correctly
DO $$
BEGIN
  -- Check if the policy exists
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' 
    AND policyname = 'Users can insert their own profile'
    AND cmd = 'INSERT'
  ) THEN
    RAISE EXCEPTION 'INSERT policy was not created successfully';
  END IF;
END $$;