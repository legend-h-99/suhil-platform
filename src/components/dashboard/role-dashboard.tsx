"use client";

import { useMockAuth } from "@/lib/mock/auth-context";
import { useRBAC } from "@/lib/rbac/use-rbac";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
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
  BookOpen,
  Clock,
  CalendarDays,
  TrendingUp,
  AlertTriangle,
  Shield,
  Lightbulb,
  ClipboardList,
  BarChart3,
  Gavel,
  UserCheck,
} from "lucide-react";
import { KPICards } from "@/components/dashboard/kpi-cards";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { SystemHealth } from "@/components/dashboard/system-health";
import TraineeDistributionChart from "@/components/dashboard/charts/trainee-distribution-chart";
import WeeklyAttendanceChart from "@/components/dashboard/charts/weekly-attendance-chart";
import BudgetChart from "@/components/dashboard/charts/budget-chart";
import DepartmentPerformanceChart from "@/components/dashboard/charts/department-performance-chart";

// ── Types ────────────────────────────────────────────────────

interface RoleDashboardProps {
  traineeDistribution: { name: string; value: number; color?: string }[];
  weeklyAttendance: { day: string; present: number; absent: number; late: number; leave: number }[];
  monthlyBudget: { month: string; allocated: number; spent: number }[];
  departmentPerformance: { name: string; trainees: number; avgGpa: number }[];
  urgentTasks: any[];
  pendingLeaves: any[];
  traineesByStatus: Record<string, number>;
  totalTrainees: number;
  // Role-specific data
  sections: any[];
  trainers: any[];
  trainees: any[];
  budgets: any[];
  transactions: any[];
  maintenance: any[];
  qualityKpis: any;
  standards: any[];
  researchProjects: any[];
  innovationProposals: any[];
  purchaseOrders: any[];
  companies: any[];
}

// ── Quick Links ──────────────────────────────────────────────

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

// ── Reusable sub-components ──────────────────────────────────

function WelcomeHeader({ nameAr, roleAr }: { nameAr: string; roleAr: string }) {
  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight">لوحة المعلومات</h2>
      <p className="text-muted-foreground">
        مرحبا، {nameAr} — {roleAr}
      </p>
    </div>
  );
}

function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "blue",
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
  color?: string;
}) {
  const colorMap: Record<string, string> = {
    blue: "text-blue-600 bg-blue-100 dark:bg-blue-900/30",
    green: "text-green-600 bg-green-100 dark:bg-green-900/30",
    orange: "text-orange-600 bg-orange-100 dark:bg-orange-900/30",
    red: "text-red-600 bg-red-100 dark:bg-red-900/30",
    purple: "text-purple-600 bg-purple-100 dark:bg-purple-900/30",
    indigo: "text-indigo-600 bg-indigo-100 dark:bg-indigo-900/30",
    emerald: "text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30",
  };
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className={`rounded-lg p-2 ${colorMap[color] ?? colorMap.blue}`}>
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
      </CardContent>
    </Card>
  );
}

function UrgentTasksCard({ tasks }: { tasks: any[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-orange-500" />
          المهام العاجلة
        </CardTitle>
      </CardHeader>
      <CardContent>
        {tasks.length === 0 ? (
          <p className="text-sm text-muted-foreground">لا توجد مهام عاجلة</p>
        ) : (
          <div className="space-y-3">
            {tasks.map((t) => (
              <div key={t.id} className="flex items-start justify-between text-sm border-b pb-2 last:border-0">
                <div>
                  <p className="font-medium">{t.title_ar}</p>
                  <p className="text-xs text-muted-foreground">{t.assignee_ar} — {t.due}</p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    t.priority_ar === "عاجل" ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {t.priority_ar}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function PendingLeavesCard({ leaves }: { leaves: any[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-blue-500" />
          اجازات معلقة ({leaves.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        {leaves.length === 0 ? (
          <p className="text-sm text-muted-foreground">لا توجد اجازات معلقة</p>
        ) : (
          <div className="space-y-3">
            {leaves.map((l) => (
              <div key={l.id} className="text-sm border-b pb-2 last:border-0">
                <p className="font-medium">{l.employee_ar}</p>
                <p className="text-xs text-muted-foreground">
                  {l.type_ar} — {l.from} الى {l.to} ({l.days} ايام)
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function TraineeStatusCard({ traineesByStatus, total }: { traineesByStatus: Record<string, number>; total: number }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-purple-500" />
          حالة المتدربين ({total})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {Object.entries(traineesByStatus)
            .sort((a, b) => b[1] - a[1])
            .map(([status, count]) => (
              <div key={status} className="flex items-center justify-between text-sm">
                <span>{status}</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 rounded-full bg-primary/20" style={{ width: `${(count / total) * 100}px` }}>
                    <div className="h-full rounded-full bg-primary" style={{ width: "100%" }} />
                  </div>
                  <span className="font-medium w-8 text-left">{count}</span>
                </div>
              </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}

function QuickLinksGrid() {
  const { canVisit } = useRBAC();
  const filtered = quickLinks.filter((link) => canVisit(link.href));

  if (filtered.length === 0) return null;

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3">الوصول السريع</h3>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((link) => (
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
  );
}

// ── Role-specific views ──────────────────────────────────────

/** college_dean: Full dashboard — everything */
function DeanDashboard(props: RoleDashboardProps) {
  return (
    <>
      <KPICards language="ar" />

      <div>
        <h3 className="text-lg font-semibold mb-3">الرسوم البيانية</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <TraineeDistributionChart data={props.traineeDistribution} />
          <WeeklyAttendanceChart data={props.weeklyAttendance} />
          <BudgetChart data={props.monthlyBudget} />
          <DepartmentPerformanceChart data={props.departmentPerformance} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <UrgentTasksCard tasks={props.urgentTasks} />
        <PendingLeavesCard leaves={props.pendingLeaves} />
        <TraineeStatusCard traineesByStatus={props.traineesByStatus} total={props.totalTrainees} />
      </div>

      <QuickLinksGrid />

      <div className="grid gap-4 md:grid-cols-2">
        <RecentActivity language="ar" />
        <SystemHealth language="ar" />
      </div>
    </>
  );
}

/** vice_dean_training: Training-focused */
function ViceDeanTrainingDashboard(props: RoleDashboardProps) {
  const totalSections = props.sections.length;
  const totalEnrolled = props.sections.reduce((s, sec) => s + sec.enrolled, 0);
  const totalCapacity = props.sections.reduce((s, sec) => s + sec.capacity, 0);
  const coopTrainees = props.trainees.filter((t) => t.status_ar === "متدرب تعاوني");
  const activeTrainees = props.trainees.filter((t) => t.status_ar === "منتظم");
  const warningTrainees = props.trainees.filter((t) => t.status_ar === "انذار اكاديمي");

  return (
    <>
      {/* KPI row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="اجمالي الشعب" value={totalSections} subtitle={`${totalEnrolled} متدرب مسجل`} icon={BookOpen} color="blue" />
        <KPICard title="المتدربون المنتظمون" value={activeTrainees.length} subtitle="منتظم حاليا" icon={Users} color="green" />
        <KPICard title="التدريب التعاوني" value={coopTrainees.length} subtitle={`في ${props.companies.length} شركة`} icon={Handshake} color="purple" />
        <KPICard title="انذار اكاديمي" value={warningTrainees.length} subtitle="يحتاجون متابعة" icon={AlertTriangle} color="red" />
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <TraineeDistributionChart data={props.traineeDistribution} />
        <WeeklyAttendanceChart data={props.weeklyAttendance} />
      </div>

      {/* Sections summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-blue-500" />
            ملخص الشعب التدريبية
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="py-2 text-right font-medium">الرمز</th>
                  <th className="py-2 text-right font-medium">المقرر</th>
                  <th className="py-2 text-right font-medium">المدرب</th>
                  <th className="py-2 text-right font-medium">التخصص</th>
                  <th className="py-2 text-center font-medium">المسجلين</th>
                  <th className="py-2 text-center font-medium">الاشغال</th>
                </tr>
              </thead>
              <tbody>
                {props.sections.slice(0, 10).map((sec) => (
                  <tr key={sec.id} className="border-b last:border-0">
                    <td className="py-2 font-mono text-xs">{sec.section_code}</td>
                    <td className="py-2">{sec.course_ar}</td>
                    <td className="py-2 text-muted-foreground">{sec.trainer_ar}</td>
                    <td className="py-2 text-muted-foreground">{sec.specialization_ar}</td>
                    <td className="py-2 text-center">{sec.enrolled}/{sec.capacity}</td>
                    <td className="py-2 text-center">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        sec.enrolled / sec.capacity > 0.9 ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                      }`}>
                        {Math.round((sec.enrolled / sec.capacity) * 100)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Coop summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Handshake className="h-4 w-4 text-purple-500" />
            ملخص التدريب التعاوني
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {props.companies.map((co) => (
              <div key={co.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <p className="font-medium text-sm">{co.name_ar}</p>
                  <p className="text-xs text-muted-foreground">{co.city_ar}</p>
                </div>
                <Badge variant="secondary">{co.trainees} متدرب</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <QuickLinksGrid />
    </>
  );
}

/** vice_dean_quality: Quality + Finance + Admin */
function ViceDeanQualityDashboard(props: RoleDashboardProps) {
  const qk = props.qualityKpis;
  const activeResearch = props.researchProjects.filter((r) => r.status_ar === "قيد التنفيذ");
  const urgentMaintenance = props.maintenance.filter((m) => m.priority_ar === "عاجل");
  const pendingPO = props.purchaseOrders.filter((po) => po.status_ar === "قيد الاعتماد");
  const totalBudgetAllocated = props.budgets.reduce((s, b) => s + b.allocated, 0);
  const totalBudgetSpent = props.budgets.reduce((s, b) => s + b.spent, 0);
  const utilizationPct = totalBudgetAllocated > 0 ? Math.round((totalBudgetSpent / totalBudgetAllocated) * 100) : 0;

  return (
    <>
      {/* Quality KPI row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="مؤشر الجودة الشامل"
          value={`${qk.overall_quality_score}%`}
          subtitle={`${qk.standards_met} من ${qk.standards_total} معايير مستوفاة`}
          icon={Shield}
          color="indigo"
        />
        <KPICard
          title="اجمالي الميزانية"
          value={`${(totalBudgetAllocated / 1000000).toFixed(1)}M`}
          subtitle={`نسبة الصرف: ${utilizationPct}%`}
          icon={DollarSign}
          color="emerald"
        />
        <KPICard title="طلبات الشراء المعلقة" value={pendingPO.length} subtitle="بانتظار الموافقة" icon={FileText} color="blue" />
        <KPICard title="صيانة عاجلة" value={urgentMaintenance.length} subtitle="تحتاج اهتمام فوري" icon={Wrench} color="red" />
      </div>

      {/* NCAAA Standards */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Shield className="h-4 w-4 text-indigo-500" />
            معايير NCAAA
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {props.standards.map((st) => (
              <div key={st.id} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs font-mono">{st.code}</Badge>
                    <span className="font-medium">{st.name_ar}</span>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    st.status_ar === "مستوفى" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                  }`}>
                    {st.status_ar} — {st.score}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${st.score >= 85 ? "bg-green-500" : st.score >= 70 ? "bg-orange-500" : "bg-red-500"}`}
                    style={{ width: `${st.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <BudgetChart data={props.monthlyBudget} />
        <DepartmentPerformanceChart data={props.departmentPerformance} />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <PendingLeavesCard leaves={props.pendingLeaves} />

        {/* Maintenance summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Wrench className="h-4 w-4 text-red-500" />
              طلبات الصيانة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {props.maintenance.map((m) => (
                <div key={m.id} className="flex items-start justify-between text-sm border-b pb-2 last:border-0">
                  <div>
                    <p className="font-medium">{m.title_ar}</p>
                    <p className="text-xs text-muted-foreground">{m.location_ar} — {m.date}</p>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      m.status_ar === "مكتمل" ? "bg-green-100 text-green-700" :
                      m.status_ar === "قيد التنفيذ" ? "bg-blue-100 text-blue-700" :
                      "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {m.status_ar}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Purchase Orders summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <FileText className="h-4 w-4 text-blue-500" />
              اوامر الشراء
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {props.purchaseOrders.map((po) => (
                <div key={po.id} className="flex items-start justify-between text-sm border-b pb-2 last:border-0">
                  <div>
                    <p className="font-medium">{po.item_ar}</p>
                    <p className="text-xs text-muted-foreground">{po.vendor_ar} — {po.amount.toLocaleString("ar-SA")} ريال</p>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      po.status_ar === "معتمد" ? "bg-green-100 text-green-700" :
                      po.status_ar === "تم التوريد" ? "bg-blue-100 text-blue-700" :
                      "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {po.status_ar}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Research & Innovation */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Research projects */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <FileText className="h-4 w-4 text-blue-500" />
              المشاريع البحثية ({activeResearch.length} نشط)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {props.researchProjects.map((rp) => (
                <div key={rp.id} className="text-sm border-b pb-3 last:border-0">
                  <div className="flex items-start justify-between mb-1">
                    <p className="font-medium">{rp.title_ar}</p>
                    <span className={`flex-shrink-0 mr-2 text-xs px-2 py-0.5 rounded-full ${
                      rp.status_ar === "قيد التنفيذ" ? "bg-blue-100 text-blue-700" :
                      rp.status_ar === "مكتمل" ? "bg-green-100 text-green-700" :
                      rp.status_ar === "معتمد" ? "bg-indigo-100 text-indigo-700" :
                      "bg-orange-100 text-orange-700"
                    }`}>
                      {rp.status_ar}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    الباحث: {rp.pi_ar} — الميزانية: {rp.budget.toLocaleString("ar-SA")} ر.س
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Innovation proposals */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-orange-500" />
              مقترحات الابتكار
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {props.innovationProposals.map((ip) => (
                <div key={ip.id} className="flex items-start justify-between text-sm border-b pb-2 last:border-0">
                  <div>
                    <p className="font-medium">{ip.title_ar}</p>
                    <p className="text-xs text-muted-foreground">
                      {ip.proposer_ar} — {ip.category_ar} — {ip.date}
                    </p>
                  </div>
                  <span className={`flex-shrink-0 mr-2 text-xs px-2 py-1 rounded-full ${
                    ip.status_ar === "معتمد" ? "bg-green-100 text-green-700" :
                    ip.status_ar === "قيد المراجعة" ? "bg-blue-100 text-blue-700" :
                    "bg-orange-100 text-orange-700"
                  }`}>
                    {ip.status_ar}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Budget details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-emerald-500" />
            تفاصيل الميزانيات
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {props.budgets.map((b) => (
              <div key={b.id} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{b.name_ar}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    b.utilization > 80 ? "bg-red-100 text-red-700" :
                    b.utilization > 60 ? "bg-orange-100 text-orange-700" :
                    "bg-green-100 text-green-700"
                  }`}>
                    {b.utilization}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${
                      b.utilization > 80 ? "bg-red-500" : b.utilization > 60 ? "bg-orange-500" : "bg-green-500"
                    }`}
                    style={{ width: `${b.utilization}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>المصروف: {b.spent.toLocaleString("ar-SA")} ريال</span>
                  <span>المتبقي: {b.remaining.toLocaleString("ar-SA")} ريال</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <QuickLinksGrid />
    </>
  );
}

/** department_head: IT Department scoped */
function DepartmentHeadDashboard(props: RoleDashboardProps) {
  const itPrograms = ["تطوير البرمجيات", "قواعد البيانات", "الدعم الفني"];
  const deptTrainees = props.trainees.filter((t) => itPrograms.includes(t.program_ar));
  const deptSections = props.sections.filter((sec) => itPrograms.includes(sec.specialization_ar));
  const deptTrainers = props.trainers.filter((tr) => tr.dept_ar === "تقنية الحاسب");

  const deptTraineesByStatus = deptTrainees.reduce((acc, t) => {
    acc[t.status_ar] = (acc[t.status_ar] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const avgGpa = deptTrainees.length > 0
    ? (deptTrainees.reduce((s, t) => s + t.gpa, 0) / deptTrainees.length).toFixed(2)
    : "—";

  // department_head tasks: tasks assigned to department members
  const deptTasks = props.urgentTasks.filter(
    (t) => deptTrainers.some((tr) => t.assignee_ar === tr.name_ar) ||
           t.assignee_ar === "م. خالد القحطاني"
  );

  return (
    <>
      {/* KPI row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="متدربو القسم" value={deptTrainees.length} subtitle="قسم تقنية الحاسب" icon={GraduationCap} color="purple" />
        <KPICard title="شعب القسم" value={deptSections.length} subtitle={`${deptTrainers.length} مدرب`} icon={BookOpen} color="blue" />
        <KPICard title="المعدل التراكمي" value={avgGpa} subtitle="متوسط المعدل" icon={TrendingUp} color="green" />
        <KPICard title="المهام النشطة" value={deptTasks.length} subtitle="مهام القسم" icon={CheckSquare} color="orange" />
      </div>

      {/* Chart */}
      <div className="grid gap-4 md:grid-cols-2">
        <WeeklyAttendanceChart data={props.weeklyAttendance} />
        <TraineeStatusCard traineesByStatus={deptTraineesByStatus} total={deptTrainees.length} />
      </div>

      {/* Department sections table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-blue-500" />
            شعب قسم تقنية الحاسب
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="py-2 text-right font-medium">الرمز</th>
                  <th className="py-2 text-right font-medium">المقرر</th>
                  <th className="py-2 text-right font-medium">المدرب</th>
                  <th className="py-2 text-right font-medium">اليوم</th>
                  <th className="py-2 text-right font-medium">الوقت</th>
                  <th className="py-2 text-center font-medium">المسجلين</th>
                </tr>
              </thead>
              <tbody>
                {deptSections.map((sec) => (
                  <tr key={sec.id} className="border-b last:border-0">
                    <td className="py-2 font-mono text-xs">{sec.section_code}</td>
                    <td className="py-2">{sec.course_ar}</td>
                    <td className="py-2 text-muted-foreground">{sec.trainer_ar}</td>
                    <td className="py-2 text-muted-foreground">{sec.day_ar}</td>
                    <td className="py-2 text-muted-foreground">{sec.time_start}–{sec.time_end}</td>
                    <td className="py-2 text-center">{sec.enrolled}/{sec.capacity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Department trainees list */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-purple-500" />
            متدربو القسم
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="py-2 text-right font-medium">الاسم</th>
                  <th className="py-2 text-right font-medium">التخصص</th>
                  <th className="py-2 text-center font-medium">المستوى</th>
                  <th className="py-2 text-center font-medium">المعدل</th>
                  <th className="py-2 text-center font-medium">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {deptTrainees.map((t) => (
                  <tr key={t.id} className="border-b last:border-0">
                    <td className="py-2 font-medium">{t.name_ar}</td>
                    <td className="py-2 text-muted-foreground">{t.program_ar}</td>
                    <td className="py-2 text-center">{t.level}</td>
                    <td className="py-2 text-center">{t.gpa}</td>
                    <td className="py-2 text-center">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        t.status_ar === "منتظم" ? "bg-green-100 text-green-700" :
                        t.status_ar === "متدرب تعاوني" ? "bg-blue-100 text-blue-700" :
                        t.status_ar === "انذار اكاديمي" ? "bg-red-100 text-red-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>
                        {t.status_ar}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {deptTasks.length > 0 && <UrgentTasksCard tasks={deptTasks} />}

      <QuickLinksGrid />
    </>
  );
}

/** trainer: Personal dashboard */
function TrainerDashboard(props: RoleDashboardProps & { userName: string }) {
  const mySections = props.sections.filter((sec) => sec.trainer_ar === props.userName);
  const totalStudents = mySections.reduce((s, sec) => s + sec.enrolled, 0);

  // Tasks assigned to this trainer
  const myTasks = props.urgentTasks.filter((t) => t.assignee_ar === props.userName);

  // Day order for sorting schedule
  const dayOrder: Record<string, number> = {
    "الاحد": 0, "الاثنين": 1, "الثلاثاء": 2, "الاربعاء": 3, "الخميس": 4,
  };
  const sortedSections = [...mySections].sort(
    (a, b) => (dayOrder[a.day_ar] ?? 99) - (dayOrder[b.day_ar] ?? 99)
  );

  return (
    <>
      {/* KPI row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="شعبي" value={mySections.length} subtitle="الشعب المسندة لك" icon={BookOpen} color="blue" />
        <KPICard title="طلابي" value={totalStudents} subtitle="اجمالي المتدربين" icon={Users} color="purple" />
        <KPICard title="مهامي" value={myTasks.length} subtitle="مهام عاجلة / عالية" icon={CheckSquare} color="orange" />
        <KPICard title="ايام التدريس" value={new Set(mySections.map((s) => s.day_ar)).size} subtitle="هذا الفصل" icon={CalendarDays} color="green" />
      </div>

      {/* Personal schedule */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-blue-500" />
            جدولي الاسبوعي
          </CardTitle>
        </CardHeader>
        <CardContent>
          {sortedSections.length === 0 ? (
            <p className="text-sm text-muted-foreground">لا توجد شعب مسندة حاليا</p>
          ) : (
            <div className="space-y-3">
              {sortedSections.map((sec) => (
                <div key={sec.id} className="flex items-center gap-4 p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                  <div className="flex-shrink-0 w-20 text-center">
                    <div className="text-sm font-semibold text-primary">{sec.day_ar}</div>
                    <div className="text-xs text-muted-foreground">{sec.time_start}–{sec.time_end}</div>
                  </div>
                  <div className="border-r pr-4 flex-1">
                    <p className="font-medium text-sm">{sec.course_ar}</p>
                    <p className="text-xs text-muted-foreground">
                      {sec.section_code} — {sec.specialization_ar} — المستوى {sec.level}
                    </p>
                  </div>
                  <div className="text-left flex-shrink-0">
                    <div className="text-sm font-medium">{sec.room}</div>
                    <div className="text-xs text-muted-foreground">{sec.enrolled}/{sec.capacity}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {myTasks.length > 0 && <UrgentTasksCard tasks={myTasks} />}

      {/* My sections detail */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-blue-500" />
            تفاصيل الشعب
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2">
            {mySections.map((sec) => {
              const occupancy = Math.round((sec.enrolled / sec.capacity) * 100);
              return (
                <div key={sec.id} className="p-3 rounded-lg border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">{sec.course_ar}</span>
                    <Badge variant="outline" className="text-xs">{sec.section_code}</Badge>
                  </div>
                  <div className="h-2 rounded-full bg-muted mb-1">
                    <div
                      className={`h-full rounded-full ${occupancy > 90 ? "bg-red-500" : "bg-blue-500"}`}
                      style={{ width: `${occupancy}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">{sec.enrolled}/{sec.capacity} متدرب ({occupancy}%)</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <QuickLinksGrid />
    </>
  );
}

/** vice_dean_trainees: Trainee affairs — admissions, counseling, activities, coop, employment */
function ViceDeanTraineesDashboard(props: RoleDashboardProps) {
  const activeTrainees = props.trainees.filter((t) => t.status_ar === "منتظم");
  const coopTrainees = props.trainees.filter((t) => t.status_ar === "متدرب تعاوني");
  const warningTrainees = props.trainees.filter((t) => t.status_ar === "انذار اكاديمي");

  return (
    <>
      {/* KPI row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="اجمالي المتدربين" value={props.trainees.length} subtitle="جميع الحالات" icon={GraduationCap} color="purple" />
        <KPICard title="المتدربون المنتظمون" value={activeTrainees.length} subtitle="منتظم حاليا" icon={Users} color="green" />
        <KPICard title="التدريب التعاوني" value={coopTrainees.length} subtitle={`في ${props.companies.length} شركة`} icon={Handshake} color="blue" />
        <KPICard title="انذار اكاديمي" value={warningTrainees.length} subtitle="يحتاجون متابعة" icon={AlertTriangle} color="red" />
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <TraineeDistributionChart data={props.traineeDistribution} />
        <TraineeStatusCard traineesByStatus={props.traineesByStatus} total={props.totalTrainees} />
      </div>

      {/* Coop summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Handshake className="h-4 w-4 text-purple-500" />
            ملخص التدريب التعاوني
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {props.companies.map((co) => (
              <div key={co.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <p className="font-medium text-sm">{co.name_ar}</p>
                  <p className="text-xs text-muted-foreground">{co.city_ar}</p>
                </div>
                <Badge variant="secondary">{co.trainees} متدرب</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <UrgentTasksCard tasks={props.urgentTasks} />

      <QuickLinksGrid />
    </>
  );
}

/** council_secretary: Governance / councils / meetings / decisions */
function CouncilSecretaryDashboard(props: RoleDashboardProps) {
  const totalTasks = props.urgentTasks.length;

  return (
    <>
      {/* KPI row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="المجالس" value={4} subtitle="مجالس فعالة" icon={Gavel} color="indigo" />
        <KPICard title="الاجتماعات" value={12} subtitle="هذا الفصل" icon={CalendarDays} color="blue" />
        <KPICard title="القرارات" value={28} subtitle="قرارات صادرة" icon={CheckSquare} color="green" />
        <KPICard title="مهام المتابعة" value={totalTasks} subtitle="مهام عاجلة / عالية" icon={AlertTriangle} color="orange" />
      </div>

      {/* Governance card */}
      <Link href="/governance">
        <Card className="hover:bg-muted/50 transition-colors">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Building2 className="h-4 w-4 text-indigo-500" />
              الحوكمة والمجالس
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">
              ادارة المجالس والاجتماعات وتوثيق القرارات ومتابعة التنفيذ
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="p-3 rounded-lg border text-center">
                <p className="text-lg font-bold text-indigo-600">مجلس الكلية</p>
                <p className="text-xs text-muted-foreground">اجتماع شهري</p>
              </div>
              <div className="p-3 rounded-lg border text-center">
                <p className="text-lg font-bold text-blue-600">المجلس الاكاديمي</p>
                <p className="text-xs text-muted-foreground">اجتماع نصف شهري</p>
              </div>
              <div className="p-3 rounded-lg border text-center">
                <p className="text-lg font-bold text-green-600">لجنة الجودة</p>
                <p className="text-xs text-muted-foreground">اجتماع شهري</p>
              </div>
              <div className="p-3 rounded-lg border text-center">
                <p className="text-lg font-bold text-purple-600">لجنة التدريب</p>
                <p className="text-xs text-muted-foreground">اجتماع اسبوعي</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>

      <UrgentTasksCard tasks={props.urgentTasks} />

      <QuickLinksGrid />
    </>
  );
}

/** registrar: Admissions & registration focused */
function RegistrarDashboard(props: RoleDashboardProps) {
  const activeTrainees = props.trainees.filter((t) => t.status_ar === "منتظم");
  const newAdmissions = props.trainees.filter((t) => t.level === 1);
  const warningTrainees = props.trainees.filter((t) => t.status_ar === "انذار اكاديمي");

  return (
    <>
      {/* KPI row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="اجمالي المتدربين" value={props.trainees.length} subtitle="مسجلون حاليا" icon={GraduationCap} color="purple" />
        <KPICard title="المنتظمون" value={activeTrainees.length} subtitle="حالة منتظم" icon={UserCheck} color="green" />
        <KPICard title="المستجدون" value={newAdmissions.length} subtitle="المستوى الاول" icon={Users} color="blue" />
        <KPICard title="انذار اكاديمي" value={warningTrainees.length} subtitle="يحتاجون متابعة" icon={AlertTriangle} color="red" />
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <TraineeDistributionChart data={props.traineeDistribution} />
        <TraineeStatusCard traineesByStatus={props.traineesByStatus} total={props.totalTrainees} />
      </div>

      {/* Trainees table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-purple-500" />
            سجل المتدربين
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="py-2 text-right font-medium">الاسم</th>
                  <th className="py-2 text-right font-medium">التخصص</th>
                  <th className="py-2 text-center font-medium">المستوى</th>
                  <th className="py-2 text-center font-medium">المعدل</th>
                  <th className="py-2 text-center font-medium">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {props.trainees.slice(0, 15).map((t) => (
                  <tr key={t.id} className="border-b last:border-0">
                    <td className="py-2 font-medium">{t.name_ar}</td>
                    <td className="py-2 text-muted-foreground">{t.program_ar}</td>
                    <td className="py-2 text-center">{t.level}</td>
                    <td className="py-2 text-center">{t.gpa}</td>
                    <td className="py-2 text-center">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        t.status_ar === "منتظم" ? "bg-green-100 text-green-700" :
                        t.status_ar === "متدرب تعاوني" ? "bg-blue-100 text-blue-700" :
                        t.status_ar === "انذار اكاديمي" ? "bg-red-100 text-red-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>
                        {t.status_ar}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <QuickLinksGrid />
    </>
  );
}

/** finance_head: Finance focused (same as old finance_officer) */
function FinanceOfficerDashboard(props: RoleDashboardProps) {
  const totalAllocated = props.budgets.reduce((s, b) => s + b.allocated, 0);
  const totalSpent = props.budgets.reduce((s, b) => s + b.spent, 0);
  const totalRemaining = props.budgets.reduce((s, b) => s + b.remaining, 0);
  const overallUtilization = Math.round((totalSpent / totalAllocated) * 100);

  const completedTx = props.transactions.filter((tx) => tx.status_ar === "مكتمل");
  const pendingTx = props.transactions.filter((tx) => tx.status_ar !== "مكتمل");
  const totalExpenses = props.transactions.filter((tx) => tx.type_ar === "صرف").reduce((s, tx) => s + tx.amount, 0);
  const totalRevenue = props.transactions.filter((tx) => tx.type_ar === "ايراد").reduce((s, tx) => s + tx.amount, 0);

  return (
    <>
      {/* KPI row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="نسبة الصرف الاجمالية"
          value={`${overallUtilization}%`}
          subtitle={`${totalSpent.toLocaleString("ar-SA")} من ${totalAllocated.toLocaleString("ar-SA")}`}
          icon={DollarSign}
          color="emerald"
        />
        <KPICard
          title="المتبقي"
          value={`${(totalRemaining / 1000000).toFixed(2)}M`}
          subtitle="ريال سعودي"
          icon={TrendingUp}
          color="green"
        />
        <KPICard title="المعاملات المكتملة" value={completedTx.length} subtitle={`من اجمالي ${props.transactions.length}`} icon={CheckSquare} color="blue" />
        <KPICard title="معاملات قيد التنفيذ" value={pendingTx.length} subtitle="بانتظار الاكتمال" icon={Clock} color="orange" />
      </div>

      {/* Budget chart */}
      <div className="grid gap-4 md:grid-cols-2">
        <BudgetChart data={props.monthlyBudget} />

        {/* Budget utilization per item */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-emerald-500" />
              الميزانيات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {props.budgets.map((b) => (
                <div key={b.id} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{b.name_ar}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      b.utilization > 80 ? "bg-red-100 text-red-700" :
                      b.utilization > 60 ? "bg-orange-100 text-orange-700" :
                      "bg-green-100 text-green-700"
                    }`}>
                      {b.utilization}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full ${
                        b.utilization > 80 ? "bg-red-500" : b.utilization > 60 ? "bg-orange-500" : "bg-green-500"
                      }`}
                      style={{ width: `${b.utilization}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>المصروف: {b.spent.toLocaleString("ar-SA")} ر.س</span>
                    <span>المتبقي: {b.remaining.toLocaleString("ar-SA")} ر.س</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transactions list */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <FileText className="h-4 w-4 text-blue-500" />
            اخر المعاملات المالية
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="py-2 text-right font-medium">الوصف</th>
                  <th className="py-2 text-right font-medium">النوع</th>
                  <th className="py-2 text-right font-medium">المبلغ</th>
                  <th className="py-2 text-right font-medium">التاريخ</th>
                  <th className="py-2 text-center font-medium">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {props.transactions.map((tx) => (
                  <tr key={tx.id} className="border-b last:border-0">
                    <td className="py-2 font-medium">{tx.description_ar}</td>
                    <td className="py-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        tx.type_ar === "ايراد" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                      }`}>
                        {tx.type_ar}
                      </span>
                    </td>
                    <td className="py-2 font-mono">{tx.amount.toLocaleString("ar-SA")} ر.س</td>
                    <td className="py-2 text-muted-foreground">{tx.date}</td>
                    <td className="py-2 text-center">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        tx.status_ar === "مكتمل" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                      }`}>
                        {tx.status_ar}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Purchase orders */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <ClipboardList className="h-4 w-4 text-purple-500" />
            اوامر الشراء
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {props.purchaseOrders.map((po) => (
              <div key={po.id} className="flex items-start justify-between text-sm border-b pb-2 last:border-0">
                <div>
                  <p className="font-medium">{po.item_ar}</p>
                  <p className="text-xs text-muted-foreground">{po.vendor_ar} — {po.amount.toLocaleString("ar-SA")} ريال</p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    po.status_ar === "معتمد" ? "bg-green-100 text-green-700" :
                    po.status_ar === "تم التوريد" ? "bg-blue-100 text-blue-700" :
                    "bg-orange-100 text-orange-700"
                  }`}
                >
                  {po.status_ar}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <QuickLinksGrid />
    </>
  );
}

// ── Main component ───────────────────────────────────────────

export default function RoleDashboard(props: RoleDashboardProps) {
  const { user } = useMockAuth();

  const roleKey = user?.role_key ?? "college_dean";
  const nameAr = user?.name_ar ?? "زائر";
  const roleAr = user?.role_ar ?? "عميد الكلية";

  return (
    <div className="space-y-6">
      <WelcomeHeader nameAr={nameAr} roleAr={roleAr} />

      {roleKey === "college_dean" && <DeanDashboard {...props} />}
      {roleKey === "vice_dean_training" && <ViceDeanTrainingDashboard {...props} />}
      {roleKey === "vice_dean_trainees" && <ViceDeanTraineesDashboard {...props} />}
      {roleKey === "vice_dean_quality" && <ViceDeanQualityDashboard {...props} />}
      {roleKey === "department_head" && <DepartmentHeadDashboard {...props} />}
      {roleKey === "trainer" && <TrainerDashboard {...props} userName={nameAr} />}
      {roleKey === "council_secretary" && <CouncilSecretaryDashboard {...props} />}
      {roleKey === "finance_head" && <FinanceOfficerDashboard {...props} />}
      {roleKey === "registrar" && <RegistrarDashboard {...props} />}
    </div>
  );
}
