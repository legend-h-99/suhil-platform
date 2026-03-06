"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { type DemoUser, findDemoUser, getDemoUserById, DEMO_USERS } from "./users";

interface MockAuthContextType {
  user: DemoUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  allUsers: DemoUser[];
}

const MockAuthContext = createContext<MockAuthContextType | null>(null);

export function MockAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(() => {
    // Auto-login with dean account for preview
    if (typeof window !== "undefined") {
      const savedId = sessionStorage.getItem("demo_user_id");
      if (savedId) return getDemoUserById(savedId);
    }
    return null;
  });

  const login = useCallback((email: string, password: string) => {
    const found = findDemoUser(email, password);
    if (found) {
      setUser(found);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("demo_user_id", found.id);
      }
      return { success: true };
    }
    return { success: false, error: "بيانات الدخول غير صحيحة" };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("demo_user_id");
    }
  }, []);

  return (
    <MockAuthContext.Provider
      value={{ user, isAuthenticated: !!user, login, logout, allUsers: DEMO_USERS }}
    >
      {children}
    </MockAuthContext.Provider>
  );
}

export function useMockAuth(): MockAuthContextType {
  const context = useContext(MockAuthContext);
  if (!context) {
    throw new Error("useMockAuth must be used within MockAuthProvider");
  }
  return context;
}
