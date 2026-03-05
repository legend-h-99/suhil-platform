import { fetchRows } from "@/lib/supabase/actions";
import { PageHeader } from "@/components/shared/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CouncilsList } from "./councils-list";
import { MeetingsList } from "./meetings-list";
import { DecisionsList } from "./decisions-list";
import { CommitteesList } from "./committees-list";

export const dynamic = "force-dynamic";

export default async function GovernancePage() {
  const [councils, meetings, decisions, committees] = await Promise.all([
    fetchRows("councils", { select: "*, org_unit:org_units(name_ar)" }),
    fetchRows("council_meetings", {
      select: "*, council:councils(name_ar)",
      orderBy: "meeting_date",
      ascending: false,
    }),
    fetchRows("council_decisions", {
      select: "*, meeting:council_meetings(meeting_number, council:councils(name_ar))",
    }),
    fetchRows("committees", { select: "*, council:councils(name_ar)" }),
  ]);

  return (
    <div>
      <PageHeader
        title="الحوكمة والمجالس"
        description="إدارة المجالس والاجتماعات والقرارات واللجان"
      />

      <Tabs defaultValue="councils" dir="rtl">
        <TabsList className="mb-4">
          <TabsTrigger value="councils">المجالس</TabsTrigger>
          <TabsTrigger value="meetings">الاجتماعات</TabsTrigger>
          <TabsTrigger value="decisions">القرارات</TabsTrigger>
          <TabsTrigger value="committees">اللجان</TabsTrigger>
        </TabsList>

        <TabsContent value="councils">
          <CouncilsList data={councils} />
        </TabsContent>
        <TabsContent value="meetings">
          <MeetingsList data={meetings} />
        </TabsContent>
        <TabsContent value="decisions">
          <DecisionsList data={decisions} />
        </TabsContent>
        <TabsContent value="committees">
          <CommitteesList data={committees} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
