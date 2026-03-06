"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Building2,
  Users,
  GraduationCap,
  DollarSign,
  Wrench,
  Shield,
  CheckSquare,
  LayoutDashboard,
  Handshake,
  Settings,
  Bot,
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
      { title: "المهام والخطط", href: "/tasks", icon: CheckSquare },
    ],
  },
  {
    label: "الحوكمة والإدارة",
    items: [
      { title: "الحوكمة والمجالس", href: "/governance", icon: Building2 },
    ],
  },
  {
    label: "شؤون التدريب",
    items: [
      { title: "شؤون المدربين", href: "/hr", icon: Users },
      { title: "القبول والمتدربين", href: "/admissions", icon: GraduationCap },
      { title: "التدريب التعاوني", href: "/coop-training", icon: Handshake },
    ],
  },
  {
    label: "الخدمات المساندة",
    items: [
      { title: "الشؤون المالية", href: "/finance", icon: DollarSign },
      { title: "الخدمات العامة", href: "/services", icon: Wrench },
    ],
  },
  {
    label: "الجودة والتقارير",
    items: [
      { title: "الجودة والبحث", href: "/quality", icon: Shield },
    ],
  },
  {
    label: "النظام",
    items: [
      { title: "المساعد الذكي", href: "/chat", icon: Bot },
      { title: "الإعدادات", href: "/settings", icon: Settings },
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
