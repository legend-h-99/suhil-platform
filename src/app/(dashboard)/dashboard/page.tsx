import { Card, CardContent } from "@/components/ui/card";
import {
  Building2,
  Users,
  GraduationCap,
  DollarSign,
  Wrench,
  FileText,
  Handshake,
  CheckSquare,
  Bot,
} from "lucide-react";
import Link from "next/link";
import { KPICards } from "@/components/dashboard/kpi-cards";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { SystemHealth } from "@/components/dashboard/system-health";

export const dynamic = "force-dynamic";

const quickLinks = [
  { title: "الحوكمة والمجالس", href: "/governance", icon: Building2, desc: "المجالس، الاجتماعات، القرارات" },
  { title: "شؤون المدربين", href: "/hr", icon: Users, desc: "الإجازات، الحضور، التقييم" },
  { title: "القبول والمتدربين", href: "/admissions", icon: GraduationCap, desc: "طلبات القبول، السجلات" },
  { title: "الشؤون المالية", href: "/finance", icon: DollarSign, desc: "الميزانيات، المشتريات" },
  { title: "الخدمات العامة", href: "/services", icon: Wrench, desc: "الصيانة، الأمن، العيادة" },
  { title: "الجودة والبحث", href: "/quality", icon: FileText, desc: "المعايير، البحوث، الابتكار" },
  { title: "التدريب التعاوني", href: "/coop-training", icon: Handshake, desc: "الشركات، المتدربون" },
  { title: "المهام والخطط", href: "/tasks", icon: CheckSquare, desc: "المهام، الخطط التشغيلية" },
  { title: "المساعد الذكي", href: "/chat", icon: Bot, desc: "استفسارات وإرشادات ذكية" },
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

      {/* KPI Cards — fetches from /api/analytics */}
      <KPICards language="ar" />

      {/* Quick Links Grid */}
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

      {/* Activity + System Health Row */}
      <div className="grid gap-4 md:grid-cols-2">
        <RecentActivity language="ar" />
        <SystemHealth language="ar" />
      </div>
    </div>
  );
}
