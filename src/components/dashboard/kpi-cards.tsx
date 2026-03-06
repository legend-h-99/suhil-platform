"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckSquare,
  Clock,
  FileText,
  Users,
  DollarSign,
  Shield,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";

interface KPI {
  kpi_key: string;
  value: number;
  label_ar: string;
  label_en: string;
  metadata: {
    icon?: string;
    color?: string;
    unit?: string;
    trend?: "up" | "down" | "flat";
    change?: number;
  };
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  CheckSquare,
  Clock,
  FileText,
  Users,
  DollarSign,
  Shield,
};

const COLOR_MAP: Record<string, string> = {
  blue: "text-blue-600 bg-blue-100 dark:bg-blue-900/30",
  orange: "text-orange-600 bg-orange-100 dark:bg-orange-900/30",
  green: "text-green-600 bg-green-100 dark:bg-green-900/30",
  purple: "text-purple-600 bg-purple-100 dark:bg-purple-900/30",
  emerald: "text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30",
  indigo: "text-indigo-600 bg-indigo-100 dark:bg-indigo-900/30",
};

interface KPICardsProps {
  language?: "ar" | "en";
}

export function KPICards({ language = "ar" }: KPICardsProps) {
  const [kpis, setKpis] = useState<KPI[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try API first, fall back to mock data
    fetch("/api/analytics")
      .then((r) => r.json())
      .then((data) => setKpis(data.kpis ?? []))
      .catch(() => {
        // Use mock data when API is unavailable
        import("@/lib/mock/data").then(({ MOCK_KPIS }) => {
          setKpis(MOCK_KPIS as KPI[]);
        });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader className="pb-2">
              <div className="h-4 bg-muted rounded w-24" />
            </CardHeader>
            <CardContent>
              <div className="h-8 bg-muted rounded w-16 mb-1" />
              <div className="h-3 bg-muted rounded w-32" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {kpis.map((kpi) => {
        const IconComp = ICON_MAP[kpi.metadata.icon ?? ""] ?? CheckSquare;
        const colorClass = COLOR_MAP[kpi.metadata.color ?? "blue"] ?? COLOR_MAP.blue;
        const TrendIcon =
          kpi.metadata.trend === "up"
            ? TrendingUp
            : kpi.metadata.trend === "down"
              ? TrendingDown
              : Minus;

        return (
          <Card key={kpi.kpi_key} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {language === "ar" ? kpi.label_ar : kpi.label_en}
              </CardTitle>
              <div className={`rounded-lg p-2 ${colorClass}`}>
                <IconComp className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {kpi.value.toLocaleString(language === "ar" ? "ar-SA" : "en-US")}
                {kpi.metadata.unit && (
                  <span className="text-sm font-normal text-muted-foreground mr-1">
                    {kpi.metadata.unit}
                  </span>
                )}
              </div>
              {kpi.metadata.trend && (
                <div className="flex items-center gap-1 mt-1">
                  <TrendIcon
                    className={`h-3 w-3 ${
                      kpi.metadata.trend === "up"
                        ? "text-green-600"
                        : kpi.metadata.trend === "down"
                          ? "text-red-600"
                          : "text-muted-foreground"
                    }`}
                  />
                  {kpi.metadata.change !== undefined && (
                    <span className="text-xs text-muted-foreground">
                      {kpi.metadata.change > 0 ? "+" : ""}
                      {kpi.metadata.change}%
                    </span>
                  )}
                </div>
              )}
              {kpi.value === 0 && (
                <p className="text-xs text-muted-foreground mt-1">
                  {language === "ar"
                    ? "سيتم التحديث عند توفر البيانات"
                    : "Will update when data is available"}
                </p>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
