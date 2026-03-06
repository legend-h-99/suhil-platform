"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Globe, LogOut, Settings, User } from "lucide-react";
import { NotificationBell } from "./notification-bell";
import { useI18n } from "@/lib/i18n";
import { useMockAuth } from "@/lib/mock";

export function Header() {
  const router = useRouter();
  const { locale, t, toggleLocale } = useI18n();
  const { user, logout } = useMockAuth();

  const displayName = user
    ? (locale === "ar" ? user.name_ar : user.name_en)
    : (locale === "ar" ? "مستخدم" : "User");
  const displayRole = user
    ? (locale === "ar" ? user.role_ar : user.role_en)
    : (locale === "ar" ? "موظف" : "Staff");

  function handleLogout() {
    logout();
    router.push("/login");
  }

  const initials = user?.avatar_initials ?? displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-background px-4 lg:px-6">
      <div className="flex items-center gap-2">
        <h1 className="text-lg font-semibold hidden md:block">
          {t.appName}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        {/* Language Toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleLocale}
          className="gap-1 text-xs"
        >
          <Globe className="h-4 w-4" />
          {locale === "ar" ? "English" : "عربي"}
        </Button>

        <NotificationBell />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2 px-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-xs">{initials}</AvatarFallback>
              </Avatar>
              <div className="hidden md:flex flex-col items-start text-sm">
                <span className="font-medium">{displayName}</span>
                <span className="text-xs text-muted-foreground">{displayRole}</span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem>
              <User className="ml-2 h-4 w-4" />
              {locale === "ar" ? "الملف الشخصي" : "Profile"}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="ml-2 h-4 w-4" />
              {t.settings}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout} className="text-destructive">
              <LogOut className="ml-2 h-4 w-4" />
              {t.logout}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
