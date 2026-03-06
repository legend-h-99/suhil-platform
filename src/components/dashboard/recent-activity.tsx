"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckSquare,
  FileText,
  Users,
  Clock,
  MessageSquare,
} from "lucide-react";

interface Activity {
  id: string;
  type: "task" | "approval" | "plan" | "chat" | "trainee";
  title_ar: string;
  title_en: string;
  timestamp: string;
  status?: string;
}

const TYPE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  task: CheckSquare,
  approval: Clock,
  plan: FileText,
  chat: MessageSquare,
  trainee: Users,
};

interface RecentActivityProps {
  language?: "ar" | "en";
}

export function RecentActivity({ language = "ar" }: RecentActivityProps) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    import("@/lib/mock/data").then(({ MOCK_ACTIVITIES }) => {
      setActivities(
        MOCK_ACTIVITIES.map((a) => ({
          id: a.id,
          type: a.type as Activity["type"],
          title_ar: a.title_ar,
          title_en: a.title_en,
          timestamp: a.timestamp,
        }))
      );
      setLoading(false);
    });
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">
          {language === "ar" ? "آخر الأنشطة" : "Recent Activity"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 animate-pulse">
                <div className="h-8 w-8 rounded-full bg-muted" />
                <div className="flex-1">
                  <div className="h-4 bg-muted rounded w-3/4 mb-1" />
                  <div className="h-3 bg-muted rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : activities.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">
              {language === "ar"
                ? "لا توجد أنشطة حالياً"
                : "No recent activity"}
            </p>
            <Badge variant="outline" className="mt-2">
              {language === "ar" ? "سيتم التحديث تلقائياً" : "Auto-updates coming"}
            </Badge>
          </div>
        ) : (
          <div className="space-y-3">
            {activities.map((activity) => {
              const Icon = TYPE_ICONS[activity.type] ?? Clock;
              return (
                <div key={activity.id} className="flex items-center gap-3">
                  <div className="rounded-full bg-primary/10 h-8 w-8 flex items-center justify-center shrink-0">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {language === "ar" ? activity.title_ar : activity.title_en}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(activity.timestamp).toLocaleString(
                        language === "ar" ? "ar-SA" : "en-US",
                        { dateStyle: "medium", timeStyle: "short" }
                      )}
                    </p>
                  </div>
                  {activity.status && (
                    <Badge variant="outline" className="text-xs">
                      {activity.status}
                    </Badge>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
