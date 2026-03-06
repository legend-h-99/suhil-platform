"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { useMockAuth, DEMO_USERS } from "@/lib/mock";
import { MOCK_INSTITUTION } from "@/lib/mock/data";

export default function SettingsPage() {
  const { user } = useMockAuth();

  return (
    <div>
      <PageHeader
        title="الإعدادات"
        description="الملف الشخصي — بيانات المؤسسة — الأدوار — النظام"
      />

      <Tabs defaultValue="profile" dir="rtl" className="w-full">
        <TabsList className="mb-6 grid w-full grid-cols-4">
          <TabsTrigger value="profile">الملف الشخصي</TabsTrigger>
          <TabsTrigger value="institution">بيانات المؤسسة</TabsTrigger>
          <TabsTrigger value="roles">الأدوار والصلاحيات</TabsTrigger>
          <TabsTrigger value="system">النظام</TabsTrigger>
        </TabsList>

        {/* ─── Tab 1: Profile ─────────────────────────────── */}
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">الملف الشخصي</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {user ? (
                <>
                  {/* Avatar + Name */}
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                      {user.avatar_initials}
                    </div>
                    <div>
                      <p className="text-xl font-semibold">{user.name_ar}</p>
                      <p className="text-sm text-muted-foreground">{user.name_en}</p>
                    </div>
                  </div>

                  {/* Details grid */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">الدور الوظيفي</p>
                      <p className="text-sm font-medium">{user.role_ar}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">القسم</p>
                      <p className="text-sm font-medium">{user.department_ar}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">البريد الإلكتروني</p>
                      <p className="text-sm font-medium" dir="ltr">{user.email}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">الأحرف الأولى</p>
                      <p className="text-sm font-medium">{user.avatar_initials}</p>
                    </div>
                  </div>

                  {/* Permissions */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium">الصلاحيات ({user.permissions.length})</p>
                    <div className="flex flex-wrap gap-2">
                      {user.permissions.map((perm) => (
                        <Badge key={perm} variant="secondary" className="text-xs">
                          {perm}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-muted-foreground">لم يتم تسجيل الدخول</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ─── Tab 2: Institution ─────────────────────────── */}
        <TabsContent value="institution">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Basic Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">معلومات أساسية</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">الاسم (عربي)</span>
                  <span className="font-medium">{MOCK_INSTITUTION.name_ar}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">الاسم (إنجليزي)</span>
                  <span className="font-medium" dir="ltr">{MOCK_INSTITUTION.name_en}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">التصنيف</span>
                  <Badge variant="default">{MOCK_INSTITUTION.category}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">المدينة</span>
                  <span className="font-medium">{MOCK_INSTITUTION.city_ar}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">العنوان</span>
                  <span className="font-medium text-end max-w-[60%]">{MOCK_INSTITUTION.address_ar}</span>
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">بيانات الاتصال</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">الهاتف</span>
                  <span className="font-medium" dir="ltr">{MOCK_INSTITUTION.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">البريد الإلكتروني</span>
                  <span className="font-medium" dir="ltr">{MOCK_INSTITUTION.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">الموقع الإلكتروني</span>
                  <span className="font-medium" dir="ltr">{MOCK_INSTITUTION.website}</span>
                </div>
              </CardContent>
            </Card>

            {/* License & Accreditation */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">الترخيص والاعتماد</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">رقم الترخيص</span>
                  <span className="font-medium" dir="ltr">{MOCK_INSTITUTION.license_number}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">تاريخ الترخيص</span>
                  <span className="font-medium" dir="ltr">{MOCK_INSTITUTION.license_date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">حالة الاعتماد</span>
                  <Badge variant="default" className="bg-green-600 hover:bg-green-700">
                    {MOCK_INSTITUTION.accreditation_status_ar}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">الإحصائيات</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">عدد الأقسام</span>
                  <span className="font-medium">{MOCK_INSTITUTION.departments_count}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">عدد التخصصات</span>
                  <span className="font-medium">{MOCK_INSTITUTION.specializations_count}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">إجمالي المدربين</span>
                  <span className="font-medium">{MOCK_INSTITUTION.total_trainers}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">إجمالي المتدربين</span>
                  <span className="font-medium">{MOCK_INSTITUTION.total_trainees.toLocaleString("ar-SA")}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ─── Tab 3: Roles & Permissions ─────────────────── */}
        <TabsContent value="roles">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DEMO_USERS.map((u) => (
              <Card key={u.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-bold">
                      {u.avatar_initials}
                    </div>
                    <div className="min-w-0">
                      <CardTitle className="truncate text-sm">{u.name_ar}</CardTitle>
                      <p className="text-xs text-muted-foreground">{u.role_ar}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-xs text-muted-foreground">{u.department_ar}</p>
                  <div className="flex flex-wrap gap-1">
                    {u.permissions.map((perm) => (
                      <Badge
                        key={perm}
                        variant="outline"
                        className="text-[10px] px-1.5 py-0"
                      >
                        {perm}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* ─── Tab 4: System ──────────────────────────────── */}
        <TabsContent value="system">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">معلومات النظام</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">الإصدار</span>
                <span className="font-medium" dir="ltr">0.2.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">المنصة</span>
                <span className="font-medium" dir="ltr">Next.js 16 + Supabase</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">قاعدة البيانات</span>
                <Badge variant="outline" className="border-amber-500 text-amber-600">
                  وضع تجريبي
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">آخر تحديث</span>
                <span className="font-medium" dir="ltr">2026-03-06</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">البيئة</span>
                <Badge variant="outline">development</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
