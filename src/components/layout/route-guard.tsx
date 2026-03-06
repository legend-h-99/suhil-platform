"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useMockAuth } from "@/lib/mock/auth-context";
import { canAccessRoute } from "@/lib/rbac";

/**
 * Client-side route guard.
 * Redirects to /unauthorized if the current user's role
 * cannot access the current route.
 *
 * Placed inside the dashboard layout so it runs on every navigation.
 */
export function RouteGuard({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useMockAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Skip guard for login, unauthorized, and common pages
    if (
      !isAuthenticated ||
      pathname === "/login" ||
      pathname === "/unauthorized"
    ) {
      return;
    }

    const roleKey = user?.role_key ?? "";
    if (roleKey && !canAccessRoute(roleKey, pathname)) {
      router.replace("/unauthorized");
    }
  }, [pathname, user, isAuthenticated, router]);

  return <>{children}</>;
}
