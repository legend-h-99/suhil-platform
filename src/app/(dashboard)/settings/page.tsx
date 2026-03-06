import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";

export default function SettingsPage() {
  return (
    <div>
      <PageHeader title="الإعدادات" description="إعدادات منصة سهيل ٢ والمستخدم" />

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">الملف الشخصي</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="text-muted-foreground">
              سيتم عرض بيانات الملف الشخصي بعد الاتصال بقاعدة البيانات
            </p>
            <Badge variant="outline">قريباً</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">معلومات المؤسسة</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="text-muted-foreground">
              إعدادات المؤسسة والهيكل التنظيمي
            </p>
            <Badge variant="outline">قريباً</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">الأدوار والصلاحيات</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="text-muted-foreground">
              إدارة الأدوار وتعيين الصلاحيات — 28 دور وظيفي و50+ صلاحية
            </p>
            <Badge variant="outline">قريباً</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">النظام</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">الإصدار</span>
              <span>0.1.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">المنصة</span>
              <span>Next.js 16 + Supabase</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">قاعدة البيانات</span>
              <Badge variant="outline">غير متصل</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
