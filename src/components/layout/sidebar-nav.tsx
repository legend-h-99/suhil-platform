"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Building2,
  Users,
  GraduationCap,
  ClipboardList,
  DollarSign,
  Wrench,
  Shield,
  BookOpen,
  BarChart3,
  Bot,
  CheckSquare,
  FileText,
  Database,
  LayoutDashboard,
  Handshake,
  Award,
  Settings,
} from "lucide-react";

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: "الرئيسية",
    items: [
      { title: "لوحة المعلومات", href: "/dashboard", icon: LayoutDashboard },
      { title: "المهام", href: "/dashboard/tasks", icon: CheckSquare },
    ],
  },
  {
    label: "الحوكمة والإدارة",
    items: [
      { title: "الحوكمة والمجالس", href: "/dashboard/governance", icon: Building2 },
      { title: "العمادة", href: "/dashboard/deanship", icon: Award },
    ],
  },
  {
    label: "شؤون التدريب",
    items: [
      { title: "شؤون المدربين", href: "/dashboard/trainers", icon: Users },
      { title: "شؤون المتدربين", href: "/dashboard/trainees", icon: GraduationCap },
      { title: "القبول والتسجيل", href: "/dashboard/admissions", icon: ClipboardList },
      { title: "التدريب التعاوني", href: "/dashboard/coop-training", icon: Handshake },
    ],
  },
  {
    label: "الخدمات المساندة",
    items: [
      { title: "الشؤون المالية", href: "/dashboard/finance", icon: DollarSign },
      { title: "الشؤون الإدارية", href: "/dashboard/admin-affairs", icon: FileText },
      { title: "الخدمات العامة", href: "/dashboard/general-services", icon: Wrench },
    ],
  },
  {
    label: "الجودة والتقارير",
    items: [
      { title: "الجودة", href: "/dashboard/quality", icon: Shield },
      { title: "البحث والابتكار", href: "/dashboard/research", icon: BookOpen },
      { title: "التقارير", href: "/dashboard/reports", icon: BarChart3 },
    ],
  },
  {
    label: "النظام",
    items: [
      { title: "الذكاء الاصطناعي", href: "/dashboard/ai", icon: Bot },
      { title: "البيانات", href: "/dashboard/data", icon: Database },
      { title: "الإعدادات", href: "/dashboard/settings", icon: Settings },
    ],
  },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 py-2">
      {NAV_GROUPS.map((group) => (
        <div key={group.label} className="px-3 py-2">
          <h4 className="mb-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            {group.label}
          </h4>
          <div className="flex flex-col gap-0.5">
            {group.items.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
