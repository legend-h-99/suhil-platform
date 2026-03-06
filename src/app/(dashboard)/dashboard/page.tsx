import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Building2,
  Users,
  GraduationCap,
  DollarSign,
  Wrench,
  FileText,
  Handshake,
  CheckSquare,
  Bot,
} from "lucide-react";
import Link from "next/link";
import { KPICards } from "@/components/dashboard/kpi-cards";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { SystemHealth } from "@/components/dashboard/system-health";
import TraineeDistributionChart from "@/components/dashboard/charts/trainee-distribution-chart";
import WeeklyAttendanceChart from "@/components/dashboard/charts/weekly-attendance-chart";
import BudgetChart from "@/components/dashboard/charts/budget-chart";
import DepartmentPerformanceChart from "@/components/dashboard/charts/department-performance-chart";
import {
  MOCK_DEPARTMENTS,
  MOCK_TRAINEES,
  MOCK_WEEKLY_ATTENDANCE,
  MOCK_MONTHLY_BUDGET,
  MOCK_TASKS,
  MOCK_LEAVE_REQUESTS,
} from "@/lib/mock/data";

export const dynamic = "force-dynamic";

const quickLinks = [
  { title: "الحوكمة والمجالس", href: "/governance", icon: Building2, desc: "المجالس، الاجتماعات، القرارات" },
  { title: "شؤون المدربين", href: "/hr", icon: Users, desc: "الإجازات، الحضور، التقييم" },
  { title: "القبول والمتدربين", href: "/admissions", icon: GraduationCap, desc: "طلبات القبول، السجلات" },
  { title: "الشؤون المالية", href: "/finance", icon: DollarSign, desc: "الميزانيات، المشتريات" },
  { title: "الخدمات العامة", href: "/services", icon: Wrench, desc: "الصيانة، الأمن، العيادة" },
  { title: "الجودة والبحث", href: "/quality", icon: FileText, desc: "المعايير، البحوث، الابتكار" },
  { title: "التدريب التعاوني", href: "/coop-training", icon: Handshake, desc: "الشركات، المتدربون" },
  { title: "المهام والخطط", href: "/tasks", icon: CheckSquare, desc: "المهام، الخطط التشغيلية" },
  { title: "المساعد الذكي", href: "/chat", icon: Bot, desc: "استفسارات وإرشادات ذكية" },
];

export default function DashboardPage() {
  // ── Compute chart data ────────────────────────────
  const traineeDistribution = MOCK_DEPARTMENTS
    .filter((d) => d.trainees > 0)
    .map((d) => ({ name: d.name_ar.replace("قسم ", ""), value: d.trainees }));

  const weeklyAttendance = MOCK_WEEKLY_ATTENDANCE.map((w) => ({
    day: w.day_ar,
    present: w.present,
    absent: w.absent,
    late: w.late,
    leave: w.leave,
  }));

  const budgetData = MOCK_MONTHLY_BUDGET.map((b) => ({
    month: b.month_ar,
    allocated: b.allocated,
    spent: b.spent,
  }));

  const deptPerformance = MOCK_DEPARTMENTS
    .filter((d) => d.trainees > 0)
    .map((d) => ({
      name: d.name_ar.replace("قسم ", ""),
      trainees: d.trainees,
      avgGpa: +(3.2 + Math.random() * 1.2).toFixed(2),
    }));

  // ── Summary data ─────────────────────────────────
  const urgentTasks = MOCK_TASKS
    .filter((t) => t.status_ar !== "مكتمل" && (t.priority_ar === "عاجل" || t.priority_ar === "عالي"))
    .slice(0, 5);

  const pendingLeaves = MOCK_LEAVE_REQUESTS
    .filter((l) => l.status_ar === "معلق");

  const traineesByStatus = MOCK_TRAINEES.reduce((acc, t) => {
    acc[t.status_ar] = (acc[t.status_ar] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">لوحة المعلومات</h2>
        <p className="text-muted-foreground">
          مرحباً بك في منصة سهيل ٢
        </p>
      </div>

      {/* KPI Cards */}
      <KPICards language="ar" />

      {/* Charts Section */}
      <div>
        <h3 className="text-lg font-semibold mb-3">الرسوم البيانية</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <TraineeDistributionChart data={traineeDistribution} />
          <WeeklyAttendanceChart data={weeklyAttendance} />
          <BudgetChart data={budgetData} />
          <DepartmentPerformanceChart data={deptPerformance} />
        </div>
      </div>

      {/* Summary Tables Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Urgent Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">⚡ المهام العاجلة</CardTitle>
          </CardHeader>
          <CardContent>
            {urgentTasks.length === 0 ? (
              <p className="text-sm text-muted-foreground">لا توجد مهام عاجلة</p>
            ) : (
              <div className="space-y-3">
                {urgentTasks.map((t) => (
                  <div key={t.id} className="flex items-start justify-between text-sm border-b pb-2 last:border-0">
                    <div>
                      <p className="font-medium">{t.title_ar}</p>
                      <p className="text-xs text-muted-foreground">{t.assignee_ar} — {t.due}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${t.priority_ar === "عاجل" ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"}`}>
                      {t.priority_ar}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pending Leaves */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">📋 إجازات معلقة ({pendingLeaves.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {pendingLeaves.length === 0 ? (
              <p className="text-sm text-muted-foreground">لا توجد إجازات معلقة</p>
            ) : (
              <div className="space-y-3">
                {pendingLeaves.map((l) => (
                  <div key={l.id} className="text-sm border-b pb-2 last:border-0">
                    <p className="font-medium">{l.employee_ar}</p>
                    <p className="text-xs text-muted-foreground">{l.type_ar} — {l.from} إلى {l.to} ({l.days} أيام)</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Trainee Status Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">🎓 حالة المتدربين ({MOCK_TRAINEES.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {Object.entries(traineesByStatus)
                .sort((a, b) => b[1] - a[1])
                .map(([status, count]) => (
                  <div key={status} className="flex items-center justify-between text-sm">
                    <span>{status}</span>
                    <div className="flex items-center gap-2">
                      <div className="h-2 rounded-full bg-primary/20" style={{ width: `${(count / MOCK_TRAINEES.length) * 100}px` }}>
                        <div className="h-full rounded-full bg-primary" style={{ width: "100%" }} />
                      </div>
                      <span className="font-medium w-8 text-left">{count}</span>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Links Grid */}
      <div>
        <h3 className="text-lg font-semibold mb-3">الوصول السريع</h3>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <Card className="hover:bg-muted/50 transition-colors h-full">
                <CardContent className="flex items-center gap-4 pt-6">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <link.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{link.title}</p>
                    <p className="text-xs text-muted-foreground">{link.desc}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Activity + System Health Row */}
      <div className="grid gap-4 md:grid-cols-2">
        <RecentActivity language="ar" />
        <SystemHealth language="ar" />
      </div>
    </div>
  );
}
