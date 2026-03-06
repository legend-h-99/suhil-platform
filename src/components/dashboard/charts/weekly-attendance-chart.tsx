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

interface WeeklyAttendanceData {
  day: string;
  present: number;
  absent: number;
  late: number;
  leave: number;
}

export default function WeeklyAttendanceChart({
  data,
}: {
  data: WeeklyAttendanceData[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>الحضور الأسبوعي</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="day" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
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
              dataKey="present"
              name="حاضر"
              stackId="attendance"
              fill="#10b981"
              radius={[0, 0, 0, 0]}
            />
            <Bar
              dataKey="late"
              name="متأخر"
              stackId="attendance"
              fill="#f59e0b"
            />
            <Bar
              dataKey="absent"
              name="غائب"
              stackId="attendance"
              fill="#ef4444"
            />
            <Bar
              dataKey="leave"
              name="إجازة"
              stackId="attendance"
              fill="#9ca3af"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
