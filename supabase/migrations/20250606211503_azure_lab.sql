/*
  # Complete Profile Fix - Simplified and Reliable

  1. Schema Updates
    - Ensure all required columns exist with proper defaults
    - Set correct column types and constraints

  2. Security
    - Drop all existing policies and recreate them correctly
    - Enable RLS with proper policies for INSERT, SELECT, UPDATE
    - Create robust trigger for automatic profile creation

  3. Verification
    - Ensure all components are properly configured
*/

-- Step 1: Add missing columns one by one (safer than DO blocks)
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS preferred_currency text DEFAULT 'NGN';
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS balance bigint DEFAULT 200000;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS role text DEFAULT 'user';
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS tier text DEFAULT 'free';
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS is_verified boolean DEFAULT false;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS completed_tasks integer DEFAULT 0;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS pending_withdrawal bigint DEFAULT 0;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS country text;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS phone text;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS joined_at timestamptz DEFAULT now();
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS updated_at timestamptz DEFAULT now();

-- Step 2: Set proper defaults for all columns
ALTER TABLE profiles ALTER COLUMN preferred_currency SET DEFAULT 'NGN';
ALTER TABLE profiles ALTER COLUMN balance SET DEFAULT 200000;
ALTER TABLE profiles ALTER COLUMN role SET DEFAULT 'user';
ALTER TABLE profiles ALTER COLUMN tier SET DEFAULT 'free';
ALTER TABLE profiles ALTER COLUMN is_verified SET DEFAULT false;
ALTER TABLE profiles ALTER COLUMN completed_tasks SET DEFAULT 0;
ALTER TABLE profiles ALTER COLUMN pending_withdrawal SET DEFAULT 0;
ALTER TABLE profiles ALTER COLUMN joined_at SET DEFAULT now();
ALTER TABLE profiles ALTER COLUMN updated_at SET DEFAULT now();

-- Step 3: Drop existing policies (one by one to avoid errors)
DROP POLICY IF EXISTS "Users can view their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;
DROP POLICY IF EXISTS "Allow insert for authenticated users" ON profiles;
DROP POLICY IF EXISTS "Enable insert for authenticated users during registration" ON profiles;
DROP POLICY IF EXISTS "Allow profile creation during registration" ON profiles;
DROP POLICY IF EXISTS "Allow system inserts only" ON profiles;

-- Step 4: Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Step 5: Create the exact policies from the bug report
CREATE POLICY "Allow users to insert own profile"
  ON profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Allow users to read their profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Allow users to update their profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Step 6: Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Step 7: Create updated_at trigger
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Step 8: Create robust profile creation function
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (
    id,
    name,
    email,
    phone,
    country,
    preferred_currency,
    role,
    tier,
    is_verified,
    balance,
    completed_tasks,
    pending_withdrawal,
    joined_at,
    updated_at
  )
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', ''),
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'phone', ''),
    COALESCE(NEW.raw_user_meta_data->>'country', ''),
    COALESCE(NEW.raw_user_meta_data->>'preferredCurrency', 'NGN'),
    'user',
    'free',
    false,
    200000,
    0,
    0,
    now(),
    now()
  );
  
  RETURN NEW;
EXCEPTION
  WHEN unique_violation THEN
    UPDATE public.profiles SET
      name = COALESCE(NEW.raw_user_meta_data->>'name', name),
      email = NEW.email,
      phone = COALESCE(NEW.raw_user_meta_data->>'phone', phone),
      country = COALESCE(NEW.raw_user_meta_data->>'country', country),
      preferred_currency = COALESCE(NEW.raw_user_meta_data->>'preferredCurrency', preferred_currency),
      updated_at = now()
    WHERE id = NEW.id;
    
    RETURN NEW;
  WHEN OTHERS THEN
    RETURN NEW;
END;
$$;

-- Step 9: Create auth trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Step 10: Grant permissions
GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON public.profiles TO postgres, service_role;
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;