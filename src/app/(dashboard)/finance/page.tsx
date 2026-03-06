import { fetchRows } from "@/lib/supabase/actions";
import { PageHeader } from "@/components/shared/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FinanceOverview } from "@/components/finance/finance-overview";
import { MOCK_MONTHLY_BUDGET } from "@/lib/mock/data";
import { BudgetsList } from "./budgets-list";
import { TransactionsList } from "./transactions-list";
import { PurchaseOrdersList } from "./purchase-orders-list";
import { WarehouseList } from "./warehouse-list";

export const dynamic = "force-dynamic";

export default async function FinancePage() {
  const [budgets, transactions, purchaseOrders, warehouse] = await Promise.all([
    fetchRows("budgets"),
    fetchRows("financial_transactions", { limit: 50 }),
    fetchRows("purchase_orders"),
    fetchRows("warehouse_items"),
  ]);

  return (
    <div>
      <PageHeader
        title="الشؤون المالية والإدارية"
        description="الميزانيات، المعاملات المالية، المشتريات، المستودعات"
      />

      <FinanceOverview budgets={budgets} transactions={transactions} monthlyBudget={MOCK_MONTHLY_BUDGET} />

      <Tabs defaultValue="budgets" dir="rtl">
        <TabsList className="mb-4">
          <TabsTrigger value="budgets">الميزانيات</TabsTrigger>
          <TabsTrigger value="transactions">المعاملات</TabsTrigger>
          <TabsTrigger value="purchases">المشتريات</TabsTrigger>
          <TabsTrigger value="warehouse">المستودع</TabsTrigger>
        </TabsList>

        <TabsContent value="budgets">
          <BudgetsList data={budgets} />
        </TabsContent>
        <TabsContent value="transactions">
          <TransactionsList data={transactions} />
        </TabsContent>
        <TabsContent value="purchases">
          <PurchaseOrdersList data={purchaseOrders} />
        </TabsContent>
        <TabsContent value="warehouse">
          <WarehouseList data={warehouse} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
