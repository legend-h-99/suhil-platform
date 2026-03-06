"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Database, Server, Wifi } from "lucide-react";

interface HealthCheck {
  name_ar: string;
  name_en: string;
  status: "operational" | "degraded" | "down";
  icon: React.ComponentType<{ className?: string }>;
}

const STATUS_COLORS: Record<string, string> = {
  operational: "bg-green-500",
  degraded: "bg-yellow-500",
  down: "bg-red-500",
};

const STATUS_LABELS: Record<string, { ar: string; en: string }> = {
  operational: { ar: "يعمل", en: "Operational" },
  degraded: { ar: "بطيء", en: "Degraded" },
  down: { ar: "متوقف", en: "Down" },
};

const HEALTH_CHECKS: HealthCheck[] = [
  { name_ar: "قاعدة البيانات", name_en: "Database", status: "operational", icon: Database },
  { name_ar: "خادم التطبيق", name_en: "App Server", status: "operational", icon: Server },
  { name_ar: "الاتصال", name_en: "Network", status: "operational", icon: Wifi },
  { name_ar: "الذكاء الاصطناعي", name_en: "AI Service", status: "operational", icon: Activity },
];

interface SystemHealthProps {
  language?: "ar" | "en";
}

export function SystemHealth({ language = "ar" }: SystemHealthProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">
          {language === "ar" ? "حالة النظام" : "System Health"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {HEALTH_CHECKS.map((check) => (
            <div key={check.name_en} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <check.icon className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  {language === "ar" ? check.name_ar : check.name_en}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full ${STATUS_COLORS[check.status]}`} />
                <Badge
                  variant={check.status === "operational" ? "outline" : "destructive"}
                  className="text-xs"
                >
                  {language === "ar"
                    ? STATUS_LABELS[check.status].ar
                    : STATUS_LABELS[check.status].en}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
