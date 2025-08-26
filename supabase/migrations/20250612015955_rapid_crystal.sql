/*
  # Add TAC (Taskafrik Activation Code) system

  1. New Tables
    - `tac_codes`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to profiles)
      - `code` (text, unique activation code)
      - `is_valid` (boolean, default true)
      - `payment_reference` (text, Paystack payment reference)
      - `amount_paid` (bigint, amount paid in kobo)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on `tac_codes` table
    - Add policy for users to view their own TAC codes
    - Add policy for admins to view all TAC codes
*/

CREATE TABLE IF NOT EXISTS tac_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  code text UNIQUE NOT NULL,
  is_valid boolean DEFAULT true,
  payment_reference text,
  amount_paid bigint DEFAULT 1400000, -- ₦14,000 in kobo
  created_at timestamptz DEFAULT now()
);

ALTER TABLE tac_codes ENABLE ROW LEVEL SECURITY;

-- Allow users to view their own TAC codes
CREATE POLICY "Users can view their own TAC codes"
  ON tac_codes
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Allow admins to view all TAC codes
CREATE POLICY "Admins can view all TAC codes"
  ON tac_codes
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.role = 'admin'
    )
  );

-- Allow system to insert TAC codes (for payment processing)
CREATE POLICY "Allow TAC code creation"
  ON tac_codes
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Allow admins to update TAC codes (for invalidation)
CREATE POLICY "Admins can update TAC codes"
  ON tac_codes
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.role = 'admin'
    )
  );

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS tac_codes_user_id_idx ON tac_codes(user_id);
CREATE INDEX IF NOT EXISTS tac_codes_code_idx ON tac_codes(code);
CREATE INDEX IF NOT EXISTS tac_codes_created_at_idx ON tac_codes(created_at DESC);