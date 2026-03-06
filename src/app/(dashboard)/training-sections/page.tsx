import { MOCK_TRAINING_SECTIONS, MOCK_SPECIALIZATIONS } from "@/lib/mock/data";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function TrainingSectionsPage() {
  // ── Compute stats ──────────────────────────────────
  const totalSections = MOCK_TRAINING_SECTIONS.length;
  const totalEnrolled = MOCK_TRAINING_SECTIONS.reduce((sum, s) => sum + s.enrolled, 0);
  const totalCapacity = MOCK_TRAINING_SECTIONS.reduce((sum, s) => sum + s.capacity, 0);
  const avgOccupancy = Math.round((totalEnrolled / totalCapacity) * 100);
  const distinctRooms = new Set(MOCK_TRAINING_SECTIONS.map((s) => s.room)).size;

  return (
    <div className="space-y-6">
      <PageHeader
        title="الشعب التدريبية"
        description="الجداول الأسبوعية — القاعات — المدربين — نسبة الامتلاء"
      />

      {/* Stats Bar */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              إجمالي الشعب
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalSections}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              متوسط الامتلاء
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{avgOccupancy}%</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              القاعات المستخدمة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{distinctRooms}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              إجمالي المسجلين
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalEnrolled}</p>
          </CardContent>
        </Card>
      </div>

      {/* Sections Table */}
      <div className="border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead className="bg-muted/50 border-b">
              <tr>
                <th className="px-4 py-3 font-medium">كود الشعبة</th>
                <th className="px-4 py-3 font-medium">المقرر</th>
                <th className="px-4 py-3 font-medium">المدرب</th>
                <th className="px-4 py-3 font-medium">التخصص</th>
                <th className="px-4 py-3 font-medium">المستوى</th>
                <th className="px-4 py-3 font-medium">اليوم</th>
                <th className="px-4 py-3 font-medium">الوقت</th>
                <th className="px-4 py-3 font-medium">القاعة</th>
                <th className="px-4 py-3 font-medium">المسجلين</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {MOCK_TRAINING_SECTIONS.map((section) => {
                const ratio = section.enrolled / section.capacity;
                let badgeColor = "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
                if (ratio >= 1) {
                  badgeColor = "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
                } else if (ratio >= 0.9) {
                  badgeColor = "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
                }

                return (
                  <tr key={section.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs">{section.section_code}</td>
                    <td className="px-4 py-3">{section.course_ar}</td>
                    <td className="px-4 py-3">{section.trainer_ar}</td>
                    <td className="px-4 py-3">{section.specialization_ar}</td>
                    <td className="px-4 py-3">{section.level}</td>
                    <td className="px-4 py-3">{section.day_ar}</td>
                    <td className="px-4 py-3 whitespace-nowrap" dir="ltr">
                      {section.time_start} — {section.time_end}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">{section.room}</td>
                    <td className="px-4 py-3">
                      <Badge className={badgeColor}>
                        {section.enrolled}/{section.capacity}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
