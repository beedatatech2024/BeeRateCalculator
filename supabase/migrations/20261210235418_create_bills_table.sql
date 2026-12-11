/*
# Create bills table (single-tenant, no auth)

1. New Tables
- `bills`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `title` (text, not null) - name/label of the bill
  - `client_name` (text) - optional client name
  - `items` (jsonb, not null, default '[]') - array of line items: { description, quantity, unit_price }
  - `tax_rate` (numeric, not null, default 0) - tax percentage
  - `discount_type` (text, not null, default 'percentage') - 'percentage' or 'fixed'
  - `discount_value` (numeric, not null, default 0)
  - `notes` (text) - optional notes
  - `total` (numeric, not null, default 0) - computed total at save time
  - `created_at` (timestamp)

2. Security
- Enable RLS on `bills`.
- Grant SELECT, INSERT, UPDATE, DELETE to `anon` + `authenticated` (single-tenant, no sign-in).
- Allow anon + authenticated CRUD because the data is intentionally shared/public.
*/

CREATE TABLE IF NOT EXISTS bills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  client_name text,
  items jsonb NOT NULL DEFAULT '[]',
  tax_rate numeric NOT NULL DEFAULT 0,
  discount_type text NOT NULL DEFAULT 'percentage',
  discount_value numeric NOT NULL DEFAULT 0,
  notes text,
  total numeric NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bills ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON bills TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_bills" ON bills;
CREATE POLICY "anon_select_bills" ON bills FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_bills" ON bills;
CREATE POLICY "anon_insert_bills" ON bills FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_bills" ON bills;
CREATE POLICY "anon_update_bills" ON bills FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_bills" ON bills;
CREATE POLICY "anon_delete_bills" ON bills FOR DELETE
TO anon, authenticated USING (true);
