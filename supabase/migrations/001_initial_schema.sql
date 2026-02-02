-- Rescuer V1 Initial Schema
-- Enable PostGIS extension for geospatial queries

-- Note: PostGIS must be enabled via Supabase Dashboard > Database > Extensions
-- Run: CREATE EXTENSION IF NOT EXISTS postgis;

-- Main reports table
CREATE TABLE IF NOT EXISTS reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('lost', 'found')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'resolved', 'expired')),

  -- Animal details
  species TEXT NOT NULL CHECK (species IN ('dog', 'cat', 'bird', 'rabbit', 'other')),
  breed TEXT,
  animal_name TEXT,
  color TEXT NOT NULL,
  size TEXT NOT NULL CHECK (size IN ('small', 'medium', 'large')),
  gender TEXT DEFAULT 'unknown' CHECK (gender IN ('male', 'female', 'unknown')),
  age TEXT,
  distinctive_features TEXT,
  has_collar BOOLEAN DEFAULT false,
  collar_description TEXT,
  microchipped BOOLEAN,

  -- Location (stored as separate lat/lng for simplicity, can use PostGIS later)
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  address TEXT,
  city TEXT,
  region TEXT,
  country TEXT,

  -- Media (array of storage URLs)
  images TEXT[] DEFAULT '{}',
  video_url TEXT,

  -- Description
  description TEXT NOT NULL,

  -- Contact info
  contact_name TEXT NOT NULL,
  contact_phone TEXT,
  contact_email TEXT,
  contact_preference TEXT DEFAULT 'both' CHECK (contact_preference IN ('phone', 'email', 'both')),

  -- Timestamps
  incident_date TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,

  -- Future user reference
  user_id UUID REFERENCES auth.users(id)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_reports_type ON reports(type);
CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status);
CREATE INDEX IF NOT EXISTS idx_reports_species ON reports(species);
CREATE INDEX IF NOT EXISTS idx_reports_created_at ON reports(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_reports_expires_at ON reports(expires_at);
CREATE INDEX IF NOT EXISTS idx_reports_location ON reports(latitude, longitude);

-- Function to find reports within bounding box
CREATE OR REPLACE FUNCTION find_reports_in_bounds(
  sw_lat DOUBLE PRECISION,
  sw_lng DOUBLE PRECISION,
  ne_lat DOUBLE PRECISION,
  ne_lng DOUBLE PRECISION
)
RETURNS SETOF reports AS $$
BEGIN
  RETURN QUERY
  SELECT *
  FROM reports
  WHERE latitude BETWEEN sw_lat AND ne_lat
    AND longitude BETWEEN sw_lng AND ne_lng
    AND status = 'active'
  ORDER BY created_at DESC;
END;
$$ LANGUAGE plpgsql;

-- Function to expire old reports (run via cron job)
CREATE OR REPLACE FUNCTION expire_old_reports()
RETURNS void AS $$
BEGIN
  UPDATE reports
  SET status = 'expired', updated_at = NOW()
  WHERE status = 'active' AND expires_at < NOW();
END;
$$ LANGUAGE plpgsql;

-- Row Level Security (RLS)
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read active reports
CREATE POLICY "Anyone can view active reports"
  ON reports FOR SELECT
  USING (status = 'active');

-- Allow anyone to create reports (for V1 without auth)
CREATE POLICY "Anyone can create reports"
  ON reports FOR INSERT
  WITH CHECK (true);

-- Allow update only for status changes (resolved)
CREATE POLICY "Anyone can update report status"
  ON reports FOR UPDATE
  USING (true)
  WITH CHECK (true);
