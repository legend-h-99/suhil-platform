"use client";

import { Bell, Clock, Calendar, Shield, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { MOCK_NOTIFICATIONS } from "@/lib/mock/data";
import { useMockAuth } from "@/lib/mock";
import { useI18n } from "@/lib/i18n";

const NOTIFICATION_ICONS: Record<string, typeof Bell> = {
  leave_approval: Bell,
  task_due: Clock,
  meeting_reminder: Calendar,
  quality_alert: Shield,
  system: Settings,
};

function getRelativeTime(timestamp: string, locale: "ar" | "en"): string {
  const now = new Date();
  const date = new Date(timestamp);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (locale === "ar") {
    if (diffMins < 1) return "الآن";
    if (diffMins < 60) return `منذ ${diffMins} دقيقة`;
    if (diffHours < 24) return `منذ ${diffHours} ساعة`;
    return `منذ ${diffDays} يوم`;
  }

  if (diffMins < 1) return "now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
}

export function NotificationBell() {
  const { user } = useMockAuth();
  const { locale } = useI18n();

  const userNotifications = MOCK_NOTIFICATIONS.filter((n) =>
    user ? n.role_keys.includes(user.role_key) : false
  );

  const unreadCount = userNotifications.filter((n) => !n.read).length;
  const displayNotifications = userNotifications.slice(0, 8);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -left-1 h-4 w-4 rounded-full bg-destructive text-[10px] font-bold text-white flex items-center justify-center">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-80 p-0"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h3 className="text-sm font-semibold">
            {locale === "ar" ? "الإشعارات" : "Notifications"}
          </h3>
          {unreadCount > 0 && (
            <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
              {unreadCount} {locale === "ar" ? "جديد" : "new"}
            </span>
          )}
        </div>

        {/* Notification List */}
        <div className="max-h-80 overflow-y-auto">
          {displayNotifications.length === 0 ? (
            <div className="px-4 py-6 text-center text-sm text-muted-foreground">
              {locale === "ar" ? "لا توجد إشعارات" : "No notifications"}
            </div>
          ) : (
            displayNotifications.map((notification) => {
              const Icon = NOTIFICATION_ICONS[notification.type] ?? Bell;
              const title =
                locale === "ar"
                  ? notification.title_ar
                  : notification.title_en;
              const body =
                locale === "ar"
                  ? notification.body_ar
                  : notification.body_en;
              const time = getRelativeTime(notification.timestamp, locale);

              return (
                <div
                  key={notification.id}
                  className={`flex items-start gap-3 border-b px-4 py-3 text-right transition-colors hover:bg-muted/50 last:border-b-0 ${
                    !notification.read ? "bg-muted/30" : ""
                  }`}
                >
                  {/* Unread Dot */}
                  <div className="mt-1.5 flex-shrink-0">
                    {!notification.read ? (
                      <span className="block h-2 w-2 rounded-full bg-blue-500" />
                    ) : (
                      <span className="block h-2 w-2" />
                    )}
                  </div>

                  {/* Icon */}
                  <div className="mt-0.5 flex-shrink-0">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium leading-tight">
                      {title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground leading-snug line-clamp-2">
                      {body}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground/70">
                      {time}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="border-t px-4 py-2.5 text-center">
          <button className="text-xs font-medium text-primary hover:underline">
            {locale === "ar" ? "عرض الكل" : "View All"}
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
