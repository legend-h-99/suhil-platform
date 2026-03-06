"use client";

import { useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import type { PieLabelRenderProps } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const LEAVE_COLORS: Record<string, string> = {
  "سنوية": "#3B82F6",
  "مرضية": "#EF4444",
  "اضطرارية": "#F59E0B",
};

const ATTENDANCE_COLORS: Record<string, string> = {
  "حاضر": "#22C55E",
  "متأخر": "#F59E0B",
  "غائب": "#EF4444",
  "إجازة": "#3B82F6",
};

interface HROverviewProps {
  leaveRequests: any[];
  attendance: any[];
}

export function HROverview({ leaveRequests, attendance }: HROverviewProps) {
  const leaveData = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const req of leaveRequests) {
      const typeRaw: string = req.type_ar || "";
      // Extract short name: "إجازة سنوية" -> "سنوية"
      const shortName = typeRaw.replace(/^إجازة\s*/, "") || typeRaw;
      counts[shortName] = (counts[shortName] || 0) + 1;
    }
    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
      color: LEAVE_COLORS[name] || "#6B7280",
    }));
  }, [leaveRequests]);

  const attendanceData = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const rec of attendance) {
      const status: string = rec.status_ar || "";
      counts[status] = (counts[status] || 0) + 1;
    }
    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
      fill: ATTENDANCE_COLORS[name] || "#6B7280",
    }));
  }, [attendance]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      {/* Leave Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>توزيع الإجازات</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={leaveData}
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
                {leaveData.map((entry, index) => (
                  <Cell
                    key={`leave-cell-${index}`}
                    fill={entry.color}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name) => [`${value}`, name]}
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

      {/* Today's Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>حضور اليوم</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
              <Tooltip
                contentStyle={{ direction: "rtl", textAlign: "right" }}
                formatter={(value, name) => [`${value}`, name]}
              />
              <Bar dataKey="value" name="العدد" radius={[4, 4, 0, 0]}>
                {attendanceData.map((entry, index) => (
                  <Cell key={`att-cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
