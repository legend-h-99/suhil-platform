"use client";

import { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import type { PieLabelRenderProps } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const EXPENSE_COLORS: Record<string, string> = {
  "صرف": "#EF4444",
  "إيراد": "#22C55E",
};

function formatSAR(value: number): string {
  return `${(value / 1000).toLocaleString("ar-SA")}K`;
}

interface FinanceOverviewProps {
  budgets: any[];
  transactions: any[];
  monthlyBudget: any[];
}

export function FinanceOverview({
  budgets,
  transactions,
  monthlyBudget,
}: FinanceOverviewProps) {
  const expenseData = useMemo(() => {
    const sums: Record<string, number> = {};
    for (const tx of transactions) {
      const type: string = tx.type_ar || "";
      sums[type] = (sums[type] || 0) + (tx.amount || 0);
    }
    return Object.entries(sums).map(([name, value]) => ({
      name,
      value,
      color: EXPENSE_COLORS[name] || "#6B7280",
    }));
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      {/* Budget Spending */}
      <Card>
        <CardHeader>
          <CardTitle>صرف الميزانية</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={monthlyBudget}>
              <defs>
                <linearGradient id="spentGradFinance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="month_ar" tick={{ fontSize: 12 }} />
              <YAxis
                tick={{ fontSize: 12 }}
                tickFormatter={formatSAR}
              />
              <Tooltip
                contentStyle={{ direction: "rtl", textAlign: "right" }}
                formatter={(value, name) => [
                  `${Number(value).toLocaleString("ar-SA")} ريال`,
                  name,
                ]}
              />
              <Area
                type="monotone"
                dataKey="allocated"
                name="المخصص"
                stroke="#93c5fd"
                strokeWidth={2}
                strokeDasharray="5 5"
                fill="none"
              />
              <Area
                type="monotone"
                dataKey="spent"
                name="المصروف"
                stroke="#2563EB"
                fill="url(#spentGradFinance)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Expense Categories */}
      <Card>
        <CardHeader>
          <CardTitle>تصنيف المعاملات</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={expenseData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                nameKey="name"
                label={(props: PieLabelRenderProps) => {
                  const { name, percent } = props;
                  return `${name} (${((percent ?? 0) * 100).toFixed(0)}%)`;
                }}
              >
                {expenseData.map((entry, index) => (
                  <Cell
                    key={`expense-cell-${index}`}
                    fill={entry.color}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name) => [
                  `${Number(value).toLocaleString("ar-SA")} ريال`,
                  name,
                ]}
                contentStyle={{ direction: "rtl", textAlign: "right" }}
              />
              <Legend
                layout="horizontal"
                verticalAlign="bottom"
                align="center"
                formatter={(value: string) => (
                  <span style={{ direction: "rtl" }}>{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
