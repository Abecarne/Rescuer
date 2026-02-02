-- Create storage bucket for report images
-- Note: This should be run via Supabase Dashboard or CLI

-- INSERT INTO storage.buckets (id, name, public)
-- VALUES ('report-images', 'report-images', true)
-- ON CONFLICT (id) DO NOTHING;

-- Policies for storage (run in Supabase Dashboard > Storage > Policies)
--
-- Public read access:
-- CREATE POLICY "Public read access for report images"
--   ON storage.objects FOR SELECT
--   USING (bucket_id = 'report-images');
--
-- Public upload access:
-- CREATE POLICY "Anyone can upload report images"
--   ON storage.objects FOR INSERT
--   WITH CHECK (bucket_id = 'report-images');
