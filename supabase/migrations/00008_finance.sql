-- =============================================================
-- Module: Finance (الشؤون المالية)
-- =============================================================

CREATE TYPE transaction_type AS ENUM ('income', 'expense', 'transfer');
CREATE TYPE po_status AS ENUM ('draft', 'pending', 'approved', 'ordered', 'received', 'cancelled');

-- Budget
CREATE TABLE budgets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  fiscal_year TEXT NOT NULL,
  org_unit_id UUID REFERENCES org_units(id),
  total_amount NUMERIC(15,2) NOT NULL,
  spent_amount NUMERIC(15,2) DEFAULT 0,
  remaining_amount NUMERIC(15,2) GENERATED ALWAYS AS (total_amount - spent_amount) STORED,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Financial Transactions
CREATE TABLE financial_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  budget_id UUID REFERENCES budgets(id),
  type transaction_type NOT NULL,
  amount NUMERIC(15,2) NOT NULL,
  description_ar TEXT NOT NULL,
  reference_number TEXT,
  category TEXT,
  created_by UUID NOT NULL REFERENCES profiles(id),
  approved_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_fin_transactions_tenant ON financial_transactions(tenant_id, created_at DESC);

-- Purchase Orders
CREATE TABLE purchase_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  po_number TEXT,
  vendor_name TEXT NOT NULL,
  total_amount NUMERIC(15,2) NOT NULL,
  status po_status DEFAULT 'draft',
  description_ar TEXT,
  budget_id UUID REFERENCES budgets(id),
  requested_by UUID NOT NULL REFERENCES profiles(id),
  approved_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Purchase Order Items
CREATE TABLE purchase_order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  po_id UUID NOT NULL REFERENCES purchase_orders(id) ON DELETE CASCADE,
  item_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  unit_price NUMERIC(15,2) NOT NULL,
  total_price NUMERIC(15,2) GENERATED ALWAYS AS (quantity * unit_price) STORED
);

-- Warehouse / Inventory
CREATE TABLE warehouse_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  name_ar TEXT NOT NULL,
  name_en TEXT,
  sku TEXT,
  category TEXT,
  quantity INTEGER DEFAULT 0,
  min_quantity INTEGER DEFAULT 0,
  location TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Warehouse Movements
CREATE TABLE warehouse_movements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  item_id UUID NOT NULL REFERENCES warehouse_items(id),
  type TEXT NOT NULL, -- 'in', 'out', 'adjustment'
  quantity INTEGER NOT NULL,
  reference_type TEXT,
  reference_id UUID,
  notes TEXT,
  created_by UUID NOT NULL REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Scrap Sales (بيع الرجيع)
CREATE TABLE scrap_sales (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  description_ar TEXT NOT NULL,
  amount NUMERIC(15,2) NOT NULL,
  buyer_name TEXT,
  status TEXT DEFAULT 'pending',
  requires_escalation BOOLEAN DEFAULT false,
  approved_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Travel Orders (أوامر الإركاب)
CREATE TABLE travel_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  employee_id UUID NOT NULL REFERENCES profiles(id),
  destination TEXT NOT NULL,
  purpose TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  estimated_cost NUMERIC(15,2),
  status TEXT DEFAULT 'pending',
  approved_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE budgets ENABLE ROW LEVEL SECURITY;
ALTER TABLE financial_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchase_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchase_order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE warehouse_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE warehouse_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE scrap_sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE travel_orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "budgets_tenant" ON budgets FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "fin_tx_tenant" ON financial_transactions FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "po_tenant" ON purchase_orders FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "po_items_tenant" ON purchase_order_items FOR SELECT USING (
  po_id IN (SELECT id FROM purchase_orders WHERE tenant_id = auth_tenant_id())
);
CREATE POLICY "warehouse_tenant" ON warehouse_items FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "warehouse_moves_tenant" ON warehouse_movements FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "scrap_tenant" ON scrap_sales FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "travel_tenant" ON travel_orders FOR ALL USING (tenant_id = auth_tenant_id());

CREATE TRIGGER set_po_updated_at
  BEFORE UPDATE ON purchase_orders FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER set_warehouse_updated_at
  BEFORE UPDATE ON warehouse_items FOR EACH ROW EXECUTE FUNCTION update_updated_at();
