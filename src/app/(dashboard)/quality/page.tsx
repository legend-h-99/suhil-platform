import { fetchRows } from "@/lib/supabase/actions";
import { PageHeader } from "@/components/shared/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StandardsList } from "./standards-list";
import { AssessmentsList } from "./assessments-list";
import { ResearchList } from "./research-list";
import { InnovationList } from "./innovation-list";
import { QualityOverview } from "@/components/quality/quality-overview";
import { MOCK_QUALITY_KPIS, MOCK_STANDARDS } from "@/lib/mock/data";

export const dynamic = "force-dynamic";

export default async function QualityPage() {
  const [standards, assessments, research, innovations] = await Promise.all([
    fetchRows("quality_standards"),
    fetchRows("quality_assessments", {
      select: "*, standard:quality_standards(name_ar), assessor:profiles(full_name_ar)",
    }),
    fetchRows("research_projects", {
      select: "*, pi:profiles!principal_investigator_id(full_name_ar)",
    }),
    fetchRows("innovation_proposals", {
      select: "*, proposer:profiles!proposed_by(full_name_ar)",
    }),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="وكالة الجودة والتميز المؤسسي"
        description="معايير الاعتماد الأكاديمي NCAAA — التقييمات — البحث العلمي — الابتكار"
      />

      {/* Quality KPIs + Standards Chart */}
      <QualityOverview kpis={MOCK_QUALITY_KPIS} standards={MOCK_STANDARDS} />

      {/* Detailed Tabs */}
      <Tabs defaultValue="standards" dir="rtl">
        <TabsList className="mb-4">
          <TabsTrigger value="standards">معايير الجودة</TabsTrigger>
          <TabsTrigger value="assessments">التقييمات</TabsTrigger>
          <TabsTrigger value="research">البحث العلمي</TabsTrigger>
          <TabsTrigger value="innovation">الابتكار</TabsTrigger>
        </TabsList>

        <TabsContent value="standards">
          <StandardsList data={standards} />
        </TabsContent>
        <TabsContent value="assessments">
          <AssessmentsList data={assessments} />
        </TabsContent>
        <TabsContent value="research">
          <ResearchList data={research} />
        </TabsContent>
        <TabsContent value="innovation">
          <InnovationList data={innovations} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
