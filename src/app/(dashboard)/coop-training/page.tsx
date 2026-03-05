import { fetchRows } from "@/lib/supabase/actions";
import { PageHeader } from "@/components/shared/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CompaniesList } from "./companies-list";
import { PlacementsList } from "./placements-list";
import { EvaluationsList } from "./evaluations-list";

export const dynamic = "force-dynamic";

export default async function CoopTrainingPage() {
  const [companies, placements, evaluations] = await Promise.all([
    fetchRows("training_companies"),
    fetchRows("coop_placements", {
      select: "*, trainee:profiles(full_name_ar), company:training_companies(name_ar)",
    }),
    fetchRows("coop_evaluations", {
      select: "*, placement:coop_placements(trainee:profiles(full_name_ar), company:training_companies(name_ar))",
    }),
  ]);

  return (
    <div>
      <PageHeader
        title="التدريب التعاوني"
        description="الشركات، التوزيعات، التقييمات"
      />

      <Tabs defaultValue="companies" dir="rtl">
        <TabsList className="mb-4">
          <TabsTrigger value="companies">الشركات</TabsTrigger>
          <TabsTrigger value="placements">التوزيعات</TabsTrigger>
          <TabsTrigger value="evaluations">التقييمات</TabsTrigger>
        </TabsList>

        <TabsContent value="companies">
          <CompaniesList data={companies} />
        </TabsContent>
        <TabsContent value="placements">
          <PlacementsList data={placements} />
        </TabsContent>
        <TabsContent value="evaluations">
          <EvaluationsList data={evaluations} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
