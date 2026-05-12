-- Create polls table
CREATE TABLE IF NOT EXISTS polls (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  start_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Create poll_options table
CREATE TABLE IF NOT EXISTS poll_options (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  poll_id UUID NOT NULL REFERENCES polls(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  votes INTEGER DEFAULT 0 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable Row Level Security
ALTER TABLE polls ENABLE ROW LEVEL SECURITY;
ALTER TABLE poll_options ENABLE ROW LEVEL SECURITY;

-- Policies: allow public read and write (adjust for production)
CREATE POLICY "Allow public read polls" ON polls FOR SELECT USING (true);
CREATE POLICY "Allow public insert polls" ON polls FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public read poll_options" ON poll_options FOR SELECT USING (true);
CREATE POLICY "Allow public insert poll_options" ON poll_options FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update poll_options votes" ON poll_options FOR UPDATE USING (true);

-- Enable Realtime for poll_options
ALTER PUBLICATION supabase_realtime ADD TABLE poll_options;
