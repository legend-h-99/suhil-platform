import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckSquare,
  Clock,
  FileText,
  Users,
  Building2,
  DollarSign,
  Wrench,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

const stats = [
  {
    title: "المهام النشطة",
    value: "—",
    icon: CheckSquare,
    description: "عند الاتصال بقاعدة البيانات",
    href: "/tasks",
    color: "text-blue-600",
  },
  {
    title: "طلبات الاعتماد",
    value: "—",
    icon: Clock,
    description: "عند الاتصال بقاعدة البيانات",
    href: "/tasks",
    color: "text-orange-600",
  },
  {
    title: "الخطط التشغيلية",
    value: "—",
    icon: FileText,
    description: "عند الاتصال بقاعدة البيانات",
    href: "/tasks",
    color: "text-green-600",
  },
  {
    title: "المتدربون",
    value: "—",
    icon: Users,
    description: "عند الاتصال بقاعدة البيانات",
    href: "/admissions",
    color: "text-purple-600",
  },
];

const quickLinks = [
  { title: "الحوكمة والمجالس", href: "/governance", icon: Building2, desc: "المجالس، الاجتماعات، القرارات" },
  { title: "شؤون المدربين", href: "/hr", icon: Users, desc: "الإجازات، الحضور، التقييم" },
  { title: "القبول والمتدربين", href: "/admissions", icon: GraduationCap, desc: "طلبات القبول، السجلات" },
  { title: "الشؤون المالية", href: "/finance", icon: DollarSign, desc: "الميزانيات، المشتريات" },
  { title: "الخدمات العامة", href: "/services", icon: Wrench, desc: "الصيانة، الأمن، العيادة" },
  { title: "الجودة والبحث", href: "/quality", icon: FileText, desc: "المعايير، البحوث، الابتكار" },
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
          <Link key={stat.title} href={stat.href}>
            <Card className="hover:bg-muted/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">الوصول السريع</h3>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <Card className="hover:bg-muted/50 transition-colors h-full">
                <CardContent className="flex items-center gap-4 pt-6">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <link.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{link.title}</p>
                    <p className="text-xs text-muted-foreground">{link.desc}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">آخر الأنشطة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span>لا توجد أنشطة حالياً</span>
                <Badge variant="outline">قريباً</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">إشعارات مهمة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span>لا توجد إشعارات</span>
                <Badge variant="outline">قريباً</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
