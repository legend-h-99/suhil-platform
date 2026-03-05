import { fetchRows } from "@/lib/supabase/actions";
import { PageHeader } from "@/components/shared/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StandardsList } from "./standards-list";
import { AssessmentsList } from "./assessments-list";
import { ResearchList } from "./research-list";
import { InnovationList } from "./innovation-list";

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
    <div>
      <PageHeader
        title="الجودة والبحث والابتكار"
        description="معايير الجودة، التقييمات، البحوث، الابتكار"
      />

      <Tabs defaultValue="standards" dir="rtl">
        <TabsList className="mb-4">
          <TabsTrigger value="standards">معايير الجودة</TabsTrigger>
          <TabsTrigger value="assessments">التقييمات</TabsTrigger>
          <TabsTrigger value="research">البحوث</TabsTrigger>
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
