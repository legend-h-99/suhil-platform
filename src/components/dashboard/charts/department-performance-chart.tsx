"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface DepartmentPerformanceData {
  name: string;
  trainees: number;
  avgGpa: number;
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
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} layout="vertical">
            <XAxis type="number" tick={{ fontSize: 12 }} />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fontSize: 12 }}
              width={120}
            />
            <Tooltip
              contentStyle={{ direction: "rtl", textAlign: "right" }}
              formatter={(value, name) => [`${value}`, name]}
            />
            <Legend
              formatter={(value: string) => (
                <span style={{ direction: "rtl" }}>{value}</span>
              )}
            />
            <Bar
              dataKey="trainees"
              name="عدد المتدربين"
              fill="#3b82f6"
              radius={[0, 4, 4, 0]}
              barSize={24}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
