-- SafeLytic Data Scaling Migration (Partner Listings & Community Curation Flywheel)
-- Decouples retail partner feeds (SKUs, pricing, affiliate links) from SafeLytic's core INCI tables.

CREATE TABLE IF NOT EXISTS partner_offers (
  id UUID PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  partner_code TEXT NOT NULL,
  partner_sku TEXT NOT NULL,
  product_url TEXT NOT NULL,
  reference_price_vnd INTEGER,
  in_stock BOOLEAN NOT NULL DEFAULT TRUE,
  synced_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_partner_offers_product_id
  ON partner_offers (product_id);

CREATE UNIQUE INDEX IF NOT EXISTS idx_partner_offers_partner_sku
  ON partner_offers (partner_code, partner_sku);

CREATE TABLE IF NOT EXISTS product_submissions (
  id UUID PRIMARY KEY,
  submitted_by_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  barcode TEXT NOT NULL DEFAULT '',
  product_name TEXT NOT NULL,
  brand TEXT NOT NULL,
  category TEXT NOT NULL,
  application_type TEXT NOT NULL DEFAULT 'leave_on',
  raw_inci_text TEXT NOT NULL,
  source_type TEXT NOT NULL,
  attribution TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  reviewer_note TEXT,
  approved_product_id TEXT REFERENCES products(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_product_submissions_status
  ON product_submissions (status, created_at DESC);

ALTER TABLE partner_offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read partner_offers" ON partner_offers
  FOR SELECT USING (TRUE);

CREATE POLICY "Users view own product_submissions" ON product_submissions
  FOR SELECT USING (auth.uid() = submitted_by_user_id);

CREATE POLICY "Users create own product_submissions" ON product_submissions
  FOR INSERT WITH CHECK (auth.uid() = submitted_by_user_id);
