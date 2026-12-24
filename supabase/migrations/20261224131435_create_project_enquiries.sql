/*
# Project enquiries table

1. New Tables
- `project_enquiries`: submissions from the public "Start Your Project" / contact form.
  - `id` (uuid, primary key)
  - `full_name` (text) — enquirer's name
  - `business_name` (text, optional)
  - `email` (text)
  - `country` (text)
  - `service_required` (text)
  - `estimated_budget` (text, optional)
  - `project_description` (text)
  - `created_at` (timestamptz)

2. Security
- Enable RLS on `project_enquiries`.
- Single-tenant public enquiry form (no sign-in in this app): grant INSERT-only to anon + authenticated.
- INSERT-only policy so the public can submit; no SELECT grant — enquiries cannot be read back through the public API.
- Submissions are intended to be read only by the agency via a privileged/server context.

3. Notes
- Spam protection is enforced client-side (honeypot + time check) and validated server-side by length limits.
*/

CREATE TABLE IF NOT EXISTS project_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  business_name text,
  email text NOT NULL,
  country text NOT NULL,
  service_required text NOT NULL,
  estimated_budget text,
  project_description text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE project_enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT (full_name, business_name, email, country, service_required, estimated_budget, project_description) ON project_enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit project enquiries" ON project_enquiries;
CREATE POLICY "Public can submit project enquiries"
ON project_enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
