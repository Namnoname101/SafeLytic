-- SafeLytic Phase B Cloud Migration (PostgreSQL / Supabase)
-- Includes pgvector, pg_trgm, all 20 core tables, and Row-Level Security (RLS) policies.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "vector";

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE,
  display_name TEXT,
  role TEXT NOT NULL DEFAULT 'user',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS skin_profiles (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  skin_type TEXT NOT NULL,
  sensitivity_level TEXT NOT NULL,
  concerns JSONB NOT NULL DEFAULT '[]'::jsonb,
  goals JSONB NOT NULL DEFAULT '[]'::jsonb,
  experience_level TEXT NOT NULL DEFAULT 'beginner',
  consent_accepted_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS allergies (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  ingredient_name TEXT NOT NULL,
  matched_ingredient_id TEXT,
  certainty TEXT NOT NULL DEFAULT 'confirmed',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ingredients (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  inci_name TEXT NOT NULL UNIQUE,
  vi_name TEXT NOT NULL,
  category TEXT NOT NULL,
  active_group TEXT NOT NULL,
  benefits JSONB NOT NULL DEFAULT '[]'::jsonb,
  potential_risks JSONB NOT NULL DEFAULT '[]'::jsonb,
  irritation_level TEXT NOT NULL,
  comedogenic_rating INTEGER NOT NULL DEFAULT 0,
  evidence_summary TEXT NOT NULL,
  embedding vector(768),
  verified BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ingredients_inci_trgm
  ON ingredients USING gin (inci_name gin_trgm_ops);

CREATE TABLE IF NOT EXISTS ingredient_aliases (
  id UUID PRIMARY KEY,
  ingredient_id TEXT NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
  alias_name TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'en'
);

CREATE INDEX IF NOT EXISTS idx_ingredient_aliases_trgm
  ON ingredient_aliases USING gin (alias_name gin_trgm_ops);

CREATE TABLE IF NOT EXISTS ingredient_evidences (
  id UUID PRIMARY KEY,
  ingredient_id TEXT NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
  source TEXT NOT NULL,
  reference TEXT NOT NULL,
  summary TEXT NOT NULL,
  url TEXT
);

CREATE TABLE IF NOT EXISTS user_ingredient_watchlist (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  ingredient_id TEXT NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  category TEXT NOT NULL,
  application_type TEXT NOT NULL,
  barcode TEXT UNIQUE,
  data_source TEXT NOT NULL,
  verified BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS product_formulas (
  id UUID PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  formula_version TEXT NOT NULL,
  formula_hash TEXT NOT NULL,
  raw_inci_text TEXT NOT NULL,
  formula_updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS product_ingredients (
  id UUID PRIMARY KEY,
  formula_id UUID NOT NULL REFERENCES product_formulas(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  raw_name TEXT NOT NULL,
  matched_ingredient_id TEXT REFERENCES ingredients(id),
  section TEXT NOT NULL DEFAULT 'standard'
);

CREATE TABLE IF NOT EXISTS product_scans (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id TEXT REFERENCES products(id),
  input_method TEXT NOT NULL,
  raw_inci_text TEXT NOT NULL,
  extraction_confidence NUMERIC,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS product_analyses (
  id UUID PRIMARY KEY,
  scan_id UUID NOT NULL REFERENCES product_scans(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id TEXT REFERENCES products(id),
  product_name TEXT NOT NULL,
  application_type TEXT NOT NULL,
  verdict TEXT NOT NULL,
  confidence TEXT NOT NULL,
  coverage_ratio NUMERIC NOT NULL,
  missing_data JSONB NOT NULL DEFAULT '[]'::jsonb,
  rule_version TEXT NOT NULL,
  formula_version TEXT NOT NULL,
  profile_snapshot_hash TEXT NOT NULL,
  ai_explanation TEXT NOT NULL,
  explanation_mode TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS compatibility_rules (
  id TEXT PRIMARY KEY,
  rule_version TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  severity TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS analysis_findings (
  id UUID PRIMARY KEY,
  analysis_id UUID NOT NULL REFERENCES product_analyses(id) ON DELETE CASCADE,
  ingredient_id TEXT REFERENCES ingredients(id),
  raw_name TEXT NOT NULL,
  severity TEXT NOT NULL,
  reason_code TEXT NOT NULL,
  title TEXT NOT NULL,
  explanation TEXT NOT NULL,
  position INTEGER NOT NULL,
  position_band TEXT NOT NULL,
  attenuated_by_rinse_off BOOLEAN NOT NULL DEFAULT FALSE,
  rule_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS routines (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS routine_steps (
  id UUID PRIMARY KEY,
  routine_id UUID NOT NULL REFERENCES routines(id) ON DELETE CASCADE,
  period TEXT NOT NULL,
  step_order INTEGER NOT NULL,
  category TEXT NOT NULL,
  product_id TEXT REFERENCES products(id),
  custom_product_name TEXT,
  custom_inci_text TEXT,
  application_type TEXT NOT NULL DEFAULT 'leave_on',
  frequency TEXT NOT NULL DEFAULT 'daily',
  days_of_week JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE IF NOT EXISTS routine_completions (
  id UUID PRIMARY KEY,
  step_id UUID NOT NULL REFERENCES routine_steps(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  completed_date TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS saved_products (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_consents (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  policy_version TEXT NOT NULL,
  decree13_accepted BOOLEAN NOT NULL,
  image_processing_accepted BOOLEAN NOT NULL,
  accepted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS feedback_reports (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  target_type TEXT NOT NULL,
  target_id TEXT NOT NULL,
  target_label TEXT NOT NULL,
  issue_type TEXT NOT NULL,
  note TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row-Level Security (RLS)
ALTER TABLE skin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE allergies ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_ingredient_watchlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE routines ENABLE ROW LEVEL SECURITY;
ALTER TABLE routine_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_consents ENABLE ROW LEVEL SECURITY;
ALTER TABLE ingredients ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Private User Data Policies (auth.uid() = user_id)
CREATE POLICY "Users manage own skin_profiles" ON skin_profiles
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own allergies" ON allergies
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own watchlist" ON user_ingredient_watchlist
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own scans" ON product_scans
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own analyses" ON product_analyses
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own routines" ON routines
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own routine_completions" ON routine_completions
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own saved_products" ON saved_products
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own consents" ON user_consents
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Public Read Policies for Verified Knowledge Base
CREATE POLICY "Public read verified ingredients" ON ingredients
  FOR SELECT USING (verified = TRUE);

CREATE POLICY "Public read verified products" ON products
  FOR SELECT USING (verified = TRUE);
