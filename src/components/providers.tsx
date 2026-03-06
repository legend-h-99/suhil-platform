"use client";

import { MockAuthProvider } from "@/lib/mock";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return <MockAuthProvider>{children}</MockAuthProvider>;
}
