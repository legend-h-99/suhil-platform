import {
  MOCK_DEPARTMENTS,
  MOCK_TRAINEES,
  MOCK_WEEKLY_ATTENDANCE,
  MOCK_MONTHLY_BUDGET,
  MOCK_TASKS,
  MOCK_LEAVE_REQUESTS,
  MOCK_TRAINING_SECTIONS,
  MOCK_TRAINERS,
  MOCK_BUDGETS,
  MOCK_TRANSACTIONS,
  MOCK_MAINTENANCE,
  MOCK_QUALITY_KPIS,
  MOCK_STANDARDS,
  MOCK_RESEARCH_PROJECTS,
  MOCK_INNOVATION_PROPOSALS,
  MOCK_PURCHASE_ORDERS,
  MOCK_COMPANIES,
} from "@/lib/mock/data";
import RoleDashboard from "@/components/dashboard/role-dashboard";

export const dynamic = "force-dynamic";

export default function DashboardPage() {
  // ── Compute chart data ────────────────────────────────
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

  // ── Summary data ─────────────────────────────────────
  const urgentTasks = MOCK_TASKS
    .filter((t) => t.status_ar !== "مكتمل" && (t.priority_ar === "عاجل" || t.priority_ar === "عالي"))
    .slice(0, 5);

  const pendingLeaves = MOCK_LEAVE_REQUESTS.filter((l) => l.status_ar === "معلق");

  const traineesByStatus = MOCK_TRAINEES.reduce((acc, t) => {
    acc[t.status_ar] = (acc[t.status_ar] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <RoleDashboard
      traineeDistribution={traineeDistribution}
      weeklyAttendance={weeklyAttendance}
      monthlyBudget={budgetData}
      departmentPerformance={deptPerformance}
      urgentTasks={urgentTasks}
      pendingLeaves={pendingLeaves}
      traineesByStatus={traineesByStatus}
      totalTrainees={MOCK_TRAINEES.length}
      sections={MOCK_TRAINING_SECTIONS}
      trainers={MOCK_TRAINERS}
      trainees={MOCK_TRAINEES}
      budgets={MOCK_BUDGETS}
      transactions={MOCK_TRANSACTIONS}
      maintenance={MOCK_MAINTENANCE}
      qualityKpis={MOCK_QUALITY_KPIS}
      standards={MOCK_STANDARDS}
      researchProjects={MOCK_RESEARCH_PROJECTS}
      innovationProposals={MOCK_INNOVATION_PROPOSALS}
      purchaseOrders={MOCK_PURCHASE_ORDERS}
      companies={MOCK_COMPANIES}
    />
  );
}
