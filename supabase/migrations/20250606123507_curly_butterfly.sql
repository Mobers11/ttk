/*
  # Add INSERT policy for profiles table

  1. Security Changes
    - Add policy to allow authenticated users to insert their own profile data
    - This enables user registration to work properly by allowing new users to create their profile entry

  2. Policy Details
    - Target: authenticated users
    - Operation: INSERT
    - Condition: user can only insert a profile with their own auth.uid() as the id
*/

-- Add policy to allow users to insert their own profile
CREATE POLICY "Users can insert their own profile"
  ON profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);