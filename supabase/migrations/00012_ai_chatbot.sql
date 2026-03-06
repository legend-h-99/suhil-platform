-- =============================================================
-- Module: AI Chatbot & Analytics
-- =============================================================

-- Chat Sessions
CREATE TABLE chat_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  user_id UUID NOT NULL REFERENCES profiles(id),
  title TEXT,
  language TEXT DEFAULT 'ar' CHECK (language IN ('ar', 'en')),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Chat Messages
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_chat_messages_session ON chat_messages(session_id, created_at);

-- KPI Snapshots (cached analytics)
CREATE TABLE kpi_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  kpi_key TEXT NOT NULL,
  value NUMERIC,
  label_ar TEXT,
  label_en TEXT,
  period TEXT NOT NULL,
  metadata JSONB DEFAULT '{}',
  captured_at TIMESTAMPTZ DEFAULT now()
);

CREATE UNIQUE INDEX idx_kpi_unique ON kpi_snapshots(tenant_id, kpi_key, period);

-- RLS
ALTER TABLE chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE kpi_snapshots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "chat_session_owner" ON chat_sessions FOR ALL
  USING (user_id = auth.uid() AND tenant_id = auth_tenant_id());

CREATE POLICY "chat_message_via_session" ON chat_messages FOR ALL
  USING (session_id IN (SELECT id FROM chat_sessions WHERE user_id = auth.uid()));

CREATE POLICY "kpi_tenant" ON kpi_snapshots FOR ALL
  USING (tenant_id = auth_tenant_id());
