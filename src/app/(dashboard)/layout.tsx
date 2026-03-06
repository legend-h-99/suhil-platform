import { SidebarNav } from "@/components/layout/sidebar-nav";
import { Header } from "@/components/layout/header";
import { RouteGuard } from "@/components/layout/route-guard";
import { I18nProvider } from "@/lib/i18n";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <I18nProvider defaultLocale="ar">
      <div className="min-h-screen flex">
        {/* Sidebar */}
        <aside className="hidden lg:flex w-64 flex-col border-l bg-card overflow-y-auto h-screen sticky top-0">
          <div className="flex h-14 items-center border-b px-4">
            <span className="text-lg font-bold">سهيل ٢</span>
          </div>
          <SidebarNav />
        </aside>

        {/* Main content */}
        <div className="flex-1 flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 p-4 lg:p-6">
            <RouteGuard>{children}</RouteGuard>
          </main>
        </div>
      </div>
    </I18nProvider>
  );
}
