/*
  # Add withdrawals table for Paystack integration

  1. New Tables
    - `withdrawals`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to profiles)
      - `amount` (bigint, withdrawal amount in base currency)
      - `currency` (text, default 'NGN')
      - `account_details` (jsonb, bank account information)
      - `status` (text, withdrawal status)
      - `paystack_transfer_code` (text, Paystack transfer code)
      - `paystack_reference` (text, Paystack reference)
      - `created_at` (timestamptz)
      - `processed_at` (timestamptz, nullable)

  2. Security
    - Enable RLS on `withdrawals` table
    - Add policy for users to insert their own withdrawals
    - Add policy for users to view their own withdrawals
    - Add policy for admins to view and update all withdrawals
*/

CREATE TABLE IF NOT EXISTS withdrawals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  amount bigint NOT NULL,
  currency text DEFAULT 'NGN',
  account_details jsonb NOT NULL,
  status text DEFAULT 'pending',
  paystack_transfer_code text,
  paystack_reference text,
  created_at timestamptz DEFAULT now(),
  processed_at timestamptz
);

ALTER TABLE withdrawals ENABLE ROW LEVEL SECURITY;

-- Allow users to insert their own withdrawals
CREATE POLICY "Users can insert their own withdrawals"
  ON withdrawals
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Allow users to view their own withdrawals
CREATE POLICY "Users can view their own withdrawals"
  ON withdrawals
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Allow admins to view all withdrawals
CREATE POLICY "Admins can view all withdrawals"
  ON withdrawals
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.role = 'admin'
    )
  );

-- Allow admins to update withdrawal status
CREATE POLICY "Admins can update withdrawals"
  ON withdrawals
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.role = 'admin'
    )
  );

-- Create index for better performance
CREATE INDEX IF NOT EXISTS withdrawals_user_id_idx ON withdrawals(user_id);
CREATE INDEX IF NOT EXISTS withdrawals_status_idx ON withdrawals(status);
CREATE INDEX IF NOT EXISTS withdrawals_created_at_idx ON withdrawals(created_at DESC);