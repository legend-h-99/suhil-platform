import { fetchRows } from "@/lib/supabase/actions";
import { PageHeader } from "@/components/shared/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MaintenanceList } from "./maintenance-list";
import { SafetyList } from "./safety-list";
import { SecurityList } from "./security-list";
import { ClinicList } from "./clinic-list";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const [maintenance, safety, security, clinic] = await Promise.all([
    fetchRows("maintenance_requests", { select: "*, requester:profiles(full_name_ar)" }),
    fetchRows("safety_inspections"),
    fetchRows("security_incidents"),
    fetchRows("clinic_visits", { select: "*, patient:profiles(full_name_ar)" }),
  ]);

  return (
    <div>
      <PageHeader
        title="الخدمات العامة"
        description="الصيانة، السلامة، الأمن، العيادة"
      />

      <Tabs defaultValue="maintenance" dir="rtl">
        <TabsList className="mb-4">
          <TabsTrigger value="maintenance">الصيانة</TabsTrigger>
          <TabsTrigger value="safety">السلامة</TabsTrigger>
          <TabsTrigger value="security">الأمن</TabsTrigger>
          <TabsTrigger value="clinic">العيادة</TabsTrigger>
        </TabsList>

        <TabsContent value="maintenance">
          <MaintenanceList data={maintenance} />
        </TabsContent>
        <TabsContent value="safety">
          <SafetyList data={safety} />
        </TabsContent>
        <TabsContent value="security">
          <SecurityList data={security} />
        </TabsContent>
        <TabsContent value="clinic">
          <ClinicList data={clinic} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
