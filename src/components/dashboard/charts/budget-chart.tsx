"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BudgetData {
  month: string;
  allocated: number;
  spent: number;
}

function formatSAR(value: number): string {
  return `${(value / 1000).toLocaleString("ar-SA")}K`;
}

export default function BudgetChart({ data }: { data: BudgetData[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>صرف الميزانية الشهري</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
            <defs>
              <linearGradient id="allocatedGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#93c5fd" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#93c5fd" stopOpacity={0.05} />
              </linearGradient>
              <linearGradient id="spentGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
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
            <Legend
              iconSize={10}
              wrapperStyle={{ paddingTop: 8 }}
              formatter={(value: string) => (
                <span style={{ direction: "rtl", fontSize: 12 }}>{value}</span>
              )}
            />
            <Area
              type="monotone"
              dataKey="allocated"
              name="المخصص"
              stroke="#93c5fd"
              fill="url(#allocatedGrad)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="spent"
              name="المصروف"
              stroke="#3b82f6"
              fill="url(#spentGrad)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
