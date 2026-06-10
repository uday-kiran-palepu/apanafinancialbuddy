/*
  # Create Leads Table

  1. New Tables
    - `leads`
      - `id` (uuid, primary key)
      - `full_name` (text, required)
      - `age` (integer)
      - `occupation` (text)
      - `monthly_income` (text)
      - `contact_number` (text, required)
      - `financial_goal` (text)
      - `consultation_method` (text)
      - `created_at` (timestamp)
      - `status` (text, default 'new')

  2. Security
    - Enable RLS on `leads` table
    - Public INSERT policy for lead capture
    - Authenticated SELECT policy for advisor access
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  age integer,
  occupation text DEFAULT '',
  monthly_income text DEFAULT '',
  contact_number text NOT NULL,
  financial_goal text DEFAULT '',
  consultation_method text DEFAULT 'whatsapp',
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit lead"
  ON leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view leads"
  ON leads FOR SELECT
  TO authenticated
  USING (true);
