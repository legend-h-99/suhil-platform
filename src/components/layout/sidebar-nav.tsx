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
  BookOpen,
  Network,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { Dictionary } from "@/lib/i18n";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface NavItem {
  titleKey: keyof Dictionary;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
  labelKey: keyof Dictionary;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    labelKey: "navMain",
    items: [
      { titleKey: "navDashboard", href: "/dashboard", icon: LayoutDashboard },
      { titleKey: "navTasks", href: "/tasks", icon: CheckSquare },
    ],
  },
  {
    labelKey: "navGovernance",
    items: [
      { titleKey: "navGovernanceCouncils", href: "/governance", icon: Building2 },
      { titleKey: "navOrgChart", href: "/org-chart", icon: Network },
    ],
  },
  {
    labelKey: "navTraineeAffairs",
    items: [
      { titleKey: "navAdmissions", href: "/admissions", icon: GraduationCap },
      { titleKey: "navCoopTraining", href: "/coop-training", icon: Handshake },
    ],
  },
  {
    labelKey: "navTrainingAffairs",
    items: [
      { titleKey: "navHR", href: "/hr", icon: Users },
      { titleKey: "navTrainingSections", href: "/training-sections", icon: BookOpen },
    ],
  },
  {
    labelKey: "navQuality",
    items: [
      { titleKey: "navQualityResearch", href: "/quality", icon: Shield },
      { titleKey: "navFinance", href: "/finance", icon: DollarSign },
    ],
  },
  {
    labelKey: "navSupport",
    items: [
      { titleKey: "navServices", href: "/services", icon: Wrench },
    ],
  },
  {
    labelKey: "navSystem",
    items: [
      { titleKey: "navChat", href: "/chat", icon: Bot },
      { titleKey: "navSettings", href: "/settings", icon: Settings },
    ],
  },
];

export function SidebarNav() {
  const pathname = usePathname();
  const { t } = useI18n();
  const { visibleGroups, canVisit } = useRBAC();

  // Filter groups by role, then filter items within each group
  const filteredGroups = NAV_GROUPS
    .filter((group) => visibleGroups.includes(group.labelKey))
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => canVisit(item.href)),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <nav className="flex flex-col gap-1 py-2">
      {filteredGroups.map((group) => (
        <div key={group.labelKey} className="px-3 py-2">
          <h4 className="mb-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            {t[group.labelKey]}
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
                  <span>{t[item.titleKey]}</span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
