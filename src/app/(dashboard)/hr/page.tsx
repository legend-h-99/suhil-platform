import { fetchRows } from "@/lib/supabase/actions";
import { PageHeader } from "@/components/shared/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HROverview } from "@/components/hr/hr-overview";
import { LeaveRequestsList } from "./leave-requests-list";
import { AttendanceList } from "./attendance-list";
import { TrainingSchedulesList } from "./training-schedules-list";
import { PerformanceList } from "./performance-list";

export const dynamic = "force-dynamic";

export default async function HRPage() {
  const [leaveRequests, attendance, schedules, evaluations] = await Promise.all([
    fetchRows("leave_requests", {
      select: "*, user:profiles(full_name_ar)",
      orderBy: "created_at",
    }),
    fetchRows("attendance_records", {
      select: "*, user:profiles(full_name_ar)",
      orderBy: "date",
      ascending: false,
      limit: 50,
    }),
    fetchRows("training_schedules", {
      select: "*, trainer:profiles(full_name_ar)",
    }),
    fetchRows("performance_evaluations", {
      select: "*, evaluatee:profiles(full_name_ar), evaluator:profiles!evaluator_id(full_name_ar)",
    }),
  ]);

  return (
    <div>
      <PageHeader
        title="شؤون المدربين والموظفين"
        description="الإجازات، الحضور، الجداول، التقييم"
      />

      <HROverview leaveRequests={leaveRequests} attendance={attendance} />

      <Tabs defaultValue="leave" dir="rtl">
        <TabsList className="mb-4">
          <TabsTrigger value="leave">الإجازات</TabsTrigger>
          <TabsTrigger value="attendance">الحضور</TabsTrigger>
          <TabsTrigger value="schedules">الجداول التدريبية</TabsTrigger>
          <TabsTrigger value="performance">تقييم الأداء</TabsTrigger>
        </TabsList>

        <TabsContent value="leave">
          <LeaveRequestsList data={leaveRequests} />
        </TabsContent>
        <TabsContent value="attendance">
          <AttendanceList data={attendance} />
        </TabsContent>
        <TabsContent value="schedules">
          <TrainingSchedulesList data={schedules} />
        </TabsContent>
        <TabsContent value="performance">
          <PerformanceList data={evaluations} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
