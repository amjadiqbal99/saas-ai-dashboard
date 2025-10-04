-- This script will seed initial data for development/testing
-- Note: Replace UUIDs with actual user IDs after signup

-- Insert a sample organization
INSERT INTO organizations (id, name, slug)
VALUES 
  ('00000000-0000-0000-0000-000000000001', 'Acme Corporation', 'acme-corp')
ON CONFLICT (id) DO NOTHING;

-- Note: Profiles will be automatically created via trigger when users sign up
-- Organization members will be added after user signup
