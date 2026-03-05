import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CheckSquare,
  Clock,
  FileText,
  Users,
} from "lucide-react";

const stats = [
  {
    title: "المهام النشطة",
    value: "24",
    icon: CheckSquare,
    description: "8 مهام مستحقة هذا الأسبوع",
  },
  {
    title: "طلبات الاعتماد",
    value: "7",
    icon: Clock,
    description: "3 طلبات بانتظار المراجعة",
  },
  {
    title: "الخطط التشغيلية",
    value: "12",
    icon: FileText,
    description: "نسبة الإنجاز الإجمالية 68%",
  },
  {
    title: "المتدربون المسجلون",
    value: "1,247",
    icon: Users,
    description: "الفصل الثاني 1446هـ",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">لوحة المعلومات</h2>
        <p className="text-muted-foreground">
          مرحباً بك في نظام إدارة الكلية التقنية
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>المهام المستحقة قريباً</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              سيتم عرض المهام بعد الاتصال بقاعدة البيانات
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>طلبات بانتظار اعتمادك</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              سيتم عرض الطلبات بعد الاتصال بقاعدة البيانات
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
