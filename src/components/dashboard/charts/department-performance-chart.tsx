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
import { TruncatedTick } from "@/components/shared/truncated-tick";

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
              formatter={(value: number | undefined) => [`${value ?? 0} متدرب`, "عدد المتدربين"]}
              labelFormatter={(label) => String(label)}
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
