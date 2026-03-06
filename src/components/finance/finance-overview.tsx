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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const EXPENSE_COLORS: Record<string, string> = {
  "صرف": "#EF4444",
  "إيراد": "#22C55E",
  "ايراد": "#22C55E",
};

function formatSAR(value: number): string {
  return `${(value / 1000).toLocaleString("ar-SA")}K`;
}

/* ── Custom outside label for pie chart ────────────────────── */
const RADIAN = Math.PI / 180;

function renderOuterLabel({
  cx,
  cy,
  midAngle,
  outerRadius,
  percent,
  name,
}: // eslint-disable-next-line @typescript-eslint/no-explicit-any
any) {
  const radius = (outerRadius as number) + 24;
  const x = (cx as number) + radius * Math.cos(-midAngle * RADIAN);
  const y = (cy as number) + radius * Math.sin(-midAngle * RADIAN);
  const pct = `${((percent as number) * 100).toFixed(0)}%`;

  return (
    <text
      x={x}
      y={y}
      fill="#555"
      textAnchor={x > (cx as number) ? "start" : "end"}
      dominantBaseline="central"
      fontSize={12}
      fontWeight={500}
    >
      {name} ({pct})
    </text>
  );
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
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyBudget} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
              <defs>
                <linearGradient id="spentGradFinance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="month_ar" tick={{ fontSize: 11 }} />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={formatSAR}
                width={55}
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
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={expenseData}
                cx="50%"
                cy="45%"
                outerRadius={75}
                innerRadius={35}
                dataKey="value"
                nameKey="name"
                label={renderOuterLabel}
                labelLine={{
                  stroke: "#999",
                  strokeWidth: 1,
                }}
                paddingAngle={3}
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
                iconSize={10}
                wrapperStyle={{ paddingTop: 12 }}
                formatter={(value: string) => (
                  <span style={{ direction: "rtl", fontSize: 12 }}>{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
