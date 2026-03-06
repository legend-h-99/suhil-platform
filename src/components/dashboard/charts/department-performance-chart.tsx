"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface DepartmentPerformanceData {
  name: string;
  trainees: number;
  avgGpa: number;
}

/* ── Custom Y-axis tick: truncate long Arabic names ──────── */
const MAX_LABEL_CHARS = 16;

function TruncatedTick({
  x,
  y,
  payload,
}: // eslint-disable-next-line @typescript-eslint/no-explicit-any
any) {
  const fullName: string = payload?.value ?? "";
  const display =
    fullName.length > MAX_LABEL_CHARS
      ? fullName.slice(0, MAX_LABEL_CHARS) + "…"
      : fullName;

  return (
    <text
      x={x}
      y={y}
      dy={4}
      textAnchor="end"
      fill="#555"
      fontSize={11}
      fontWeight={400}
    >
      {display}
    </text>
  );
}

export default function DepartmentPerformanceChart({
  data,
}: {
  data: DepartmentPerformanceData[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>أداء الأقسام — عدد المتدربين</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ left: 10, right: 40, top: 5, bottom: 5 }}
          >
            <XAxis type="number" tick={{ fontSize: 12 }} />
            <YAxis
              type="category"
              dataKey="name"
              tick={<TruncatedTick />}
              width={130}
            />
            <Tooltip
              contentStyle={{ direction: "rtl", textAlign: "right" }}
              formatter={(value: number) => [`${value} متدرب`, "عدد المتدربين"]}
              labelFormatter={(label: string) => label}
            />
            <Bar
              dataKey="trainees"
              name="عدد المتدربين"
              fill="#3b82f6"
              radius={[0, 4, 4, 0]}
              barSize={28}
            >
              <LabelList
                dataKey="trainees"
                position="right"
                style={{ fontSize: 12, fill: "#555", fontWeight: 500 }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
