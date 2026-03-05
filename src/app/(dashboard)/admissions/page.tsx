import { fetchRows } from "@/lib/supabase/actions";
import { PageHeader } from "@/components/shared/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ApplicationsList } from "./applications-list";
import { TraineesList } from "./trainees-list";
import { SpecializationsList } from "./specializations-list";

export const dynamic = "force-dynamic";

export default async function AdmissionsPage() {
  const [applications, trainees, specializations] = await Promise.all([
    fetchRows("applications", {
      select: "*, specialization:specializations(name_ar)",
    }),
    fetchRows("trainee_records", {
      select: "*, user:profiles(full_name_ar), specialization:specializations(name_ar)",
    }),
    fetchRows("specializations"),
  ]);

  return (
    <div>
      <PageHeader
        title="القبول والتسجيل وشؤون المتدربين"
        description="إدارة طلبات القبول والمتدربين والتخصصات"
      />

      <Tabs defaultValue="applications" dir="rtl">
        <TabsList className="mb-4">
          <TabsTrigger value="applications">طلبات القبول</TabsTrigger>
          <TabsTrigger value="trainees">المتدربون</TabsTrigger>
          <TabsTrigger value="specializations">التخصصات</TabsTrigger>
        </TabsList>

        <TabsContent value="applications">
          <ApplicationsList data={applications} />
        </TabsContent>
        <TabsContent value="trainees">
          <TraineesList data={trainees} />
        </TabsContent>
        <TabsContent value="specializations">
          <SpecializationsList data={specializations} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
