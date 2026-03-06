"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldAlert, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useMockAuth } from "@/lib/mock";
import { useI18n } from "@/lib/i18n";

export default function UnauthorizedPage() {
  const { user } = useMockAuth();
  const { locale } = useI18n();

  const displayRole = user
    ? locale === "ar" ? user.role_ar : user.role_en
    : "";

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="w-full max-w-md text-center">
        <CardContent className="pt-10 pb-8 px-8 space-y-6">
          <div className="flex justify-center">
            <div className="rounded-full bg-red-100 dark:bg-red-900/30 p-4">
              <ShieldAlert className="h-12 w-12 text-red-600 dark:text-red-400" />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold">
              {locale === "ar" ? "غير مصرح لك" : "Access Denied"}
            </h1>
            <p className="text-muted-foreground text-sm">
              {locale === "ar"
                ? "ليس لديك صلاحية للوصول إلى هذه الصفحة."
                : "You do not have permission to access this page."}
            </p>
            {displayRole && (
              <p className="text-xs text-muted-foreground">
                {locale === "ar" ? "دورك الحالي:" : "Your current role:"}{" "}
                <span className="font-medium text-foreground">{displayRole}</span>
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Button asChild>
              <Link href="/dashboard">
                <ArrowRight className="ml-2 h-4 w-4" />
                {locale === "ar" ? "العودة للوحة المعلومات" : "Back to Dashboard"}
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
