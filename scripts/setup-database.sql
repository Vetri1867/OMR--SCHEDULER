-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- Enable RLS on users table
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create RLS policy: users can read their own data
CREATE POLICY "Users can read their own data" ON users
  FOR SELECT
  USING (auth.uid()::text = id::text);

-- Create RLS policy: allow insertion for signup
CREATE POLICY "Allow signup" ON users
  FOR INSERT
  WITH CHECK (true);
