/*
  # Create RSVP table for birthday event

  1. New Tables
    - `rsvps`
      - `id` (uuid, primary key)
      - `name` (text) - Guest name
      - `attending` (boolean) - Whether they will attend
      - `created_at` (timestamp) - When they confirmed
  
  2. Security
    - Enable RLS on `rsvps` table
    - Add policy for anyone to insert their RSVP (public event)
    - Add policy for anyone to read RSVPs (to show count if needed)
*/

CREATE TABLE IF NOT EXISTS rsvps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  attending boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE rsvps ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit RSVP"
  ON rsvps FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can view RSVPs"
  ON rsvps FOR SELECT
  TO anon, authenticated
  USING (true);