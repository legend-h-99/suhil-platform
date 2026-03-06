"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useMockAuth, DEMO_USERS } from "@/lib/mock";
import { Shield, User } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { login } = useMockAuth();

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Small delay to simulate network request
    setTimeout(() => {
      const result = login(email, password);
      if (result.success) {
        router.push("/dashboard");
      } else {
        setError(result.error ?? "بيانات الدخول غير صحيحة");
      }
      setLoading(false);
    }, 400);
  }

  function quickLogin(demoEmail: string) {
    setEmail(demoEmail);
    setPassword("demo123");
    setLoading(true);
    setError(null);
    setTimeout(() => {
      const result = login(demoEmail, "demo123");
      if (result.success) {
        router.push("/dashboard");
      }
      setLoading(false);
    }, 300);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 p-4">
      <div className="w-full max-w-4xl grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* Login Form */}
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">
              سهيل ٢
            </CardTitle>
            <CardDescription>
              منصة إدارة متكاملة للكليات التقنية
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">البريد الإلكتروني</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="dean@suhil2.sa"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  dir="ltr"
                  className="text-left"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">كلمة المرور</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="demo123"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  dir="ltr"
                  className="text-left"
                />
              </div>
              {error && (
                <p className="text-sm text-destructive text-center">{error}</p>
              )}
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "جاري الدخول..." : "تسجيل الدخول"}
              </Button>
            </form>

            <div className="mt-4 p-3 bg-muted rounded-lg text-xs text-muted-foreground text-center">
              <p className="font-medium mb-1">وضع العرض التجريبي</p>
              <p>كلمة المرور لجميع الحسابات: <code className="bg-background px-1 rounded">demo123</code></p>
            </div>
          </CardContent>
        </Card>

        {/* Quick Login Panel */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Shield className="h-4 w-4" />
              دخول سريع — حسابات تجريبية
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {DEMO_USERS.map((u) => (
              <button
                key={u.id}
                onClick={() => quickLogin(u.email)}
                disabled={loading}
                className="w-full flex items-center gap-3 rounded-lg border p-2.5 text-right hover:bg-accent transition-colors disabled:opacity-50"
              >
                <div className="rounded-full bg-primary/10 h-9 w-9 flex items-center justify-center shrink-0 text-xs font-bold text-primary">
                  {u.avatar_initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{u.name_ar}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                      {u.role_ar}
                    </Badge>
                  </div>
                </div>
                <User className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              </button>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
