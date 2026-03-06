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
  LabelList,
} from "recharts";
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
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={leaveData}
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
                {leaveData.map((entry, index) => (
                  <Cell
                    key={`leave-cell-${index}`}
                    fill={entry.color}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name) => [`${value} إجازة`, name]}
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

      {/* Today's Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>حضور اليوم</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={attendanceData} margin={{ top: 15, right: 10, left: 0, bottom: 5 }}>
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
                <LabelList
                  dataKey="value"
                  position="top"
                  style={{ fontSize: 12, fill: "#555", fontWeight: 500 }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
