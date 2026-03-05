import { fetchRows } from "@/lib/supabase/actions";
import { PageHeader } from "@/components/shared/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TasksList } from "./tasks-list";
import { PlansList } from "./plans-list";
import { ReportsList } from "./reports-list";

export const dynamic = "force-dynamic";

export default async function TasksPage() {
  const [tasks, plans, reports] = await Promise.all([
    fetchRows("tasks", {
      select: "*, assignee:profiles!assigned_to(full_name_ar), plan:operational_plans(title_ar)",
    }),
    fetchRows("operational_plans"),
    fetchRows("reports"),
  ]);

  return (
    <div>
      <PageHeader
        title="المهام والخطط والتقارير"
        description="متابعة المهام والخطط التشغيلية والتقارير"
      />

      <Tabs defaultValue="tasks" dir="rtl">
        <TabsList className="mb-4">
          <TabsTrigger value="tasks">المهام</TabsTrigger>
          <TabsTrigger value="plans">الخطط التشغيلية</TabsTrigger>
          <TabsTrigger value="reports">التقارير</TabsTrigger>
        </TabsList>

        <TabsContent value="tasks">
          <TasksList data={tasks} />
        </TabsContent>
        <TabsContent value="plans">
          <PlansList data={plans} />
        </TabsContent>
        <TabsContent value="reports">
          <ReportsList data={reports} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
