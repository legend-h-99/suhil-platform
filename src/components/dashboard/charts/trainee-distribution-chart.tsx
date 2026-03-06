"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const COLORS = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b", "#ef4444", "#06b6d4"];

interface TraineeDistributionData {
  name: string;
  value: number;
  color?: string;
}

/* ── Custom outside label with connector line ──────────────── */
const RADIAN = Math.PI / 180;

function renderOuterLabel({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
  name,
}: // eslint-disable-next-line @typescript-eslint/no-explicit-any
any) {
  const radius = (outerRadius as number) + 28;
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
      fontSize={11}
      fontWeight={500}
    >
      {pct}
    </text>
  );
}

export default function TraineeDistributionChart({
  data,
}: {
  data: TraineeDistributionData[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>توزيع المتدربين حسب القسم</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="45%"
              outerRadius={85}
              innerRadius={40}
              dataKey="value"
              nameKey="name"
              label={renderOuterLabel}
              labelLine={{
                stroke: "#999",
                strokeWidth: 1,
              }}
              paddingAngle={2}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color || COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [`${value} متدرب`, name]}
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
  );
}
