"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { Bot, Send, User, Globe } from "lucide-react";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface Message {
  role: "user" | "assistant";
  content: string;
}

/** Quick-access suggestions mapped to route prefixes for RBAC filtering */
const SUGGESTIONS: { ar: string; en: string; routes: string[] }[] = [
  { ar: "📊 كم عدد المتدربين؟", en: "📊 How many trainees?", routes: ["/admissions", "/coop-training"] },
  { ar: "👨‍🏫 المدربين", en: "👨‍🏫 Trainers", routes: ["/hr"] },
  { ar: "🏛️ الأقسام التدريبية", en: "🏛️ Departments", routes: ["/training-sections", "/hr"] },
  { ar: "📚 التخصصات المتاحة", en: "📚 Specializations", routes: ["/training-sections", "/admissions"] },
  { ar: "💰 حالة الميزانية", en: "💰 Budget status", routes: ["/finance"] },
  { ar: "🏅 معايير الجودة", en: "🏅 Quality standards", routes: ["/quality"] },
  { ar: "✅ المهام", en: "✅ Tasks", routes: ["/tasks"] },
  { ar: "🎓 القبول", en: "🎓 Admissions", routes: ["/admissions"] },
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [language, setLanguage] = useState<"ar" | "en">("ar");
  const scrollRef = useRef<HTMLDivElement>(null);
  const { canVisit, roleKey } = useRBAC();

  /** Filter quick-access suggestions by what the user's role can access */
  const filteredSuggestions = useMemo(
    () => SUGGESTIONS.filter((s) => s.routes.some((r) => canVisit(r))),
    [canVisit],
  );

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, sessionId, language, roleKey }),
      });
      const data = await res.json();

      if (data.sessionId) setSessionId(data.sessionId);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.response ?? data.error ?? "حدث خطأ" },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: language === "ar" ? "عذراً، حدث خطأ في الاتصال." : "Sorry, connection error.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <PageHeader
        title={language === "ar" ? "المساعد الذكي" : "AI Assistant"}
        description={
          language === "ar"
            ? "اسأل أي سؤال عن أنظمة الكلية"
            : "Ask any question about college systems"
        }
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLanguage((l) => (l === "ar" ? "en" : "ar"))}
          >
            <Globe className="h-4 w-4 ml-1" />
            {language === "ar" ? "English" : "عربي"}
          </Button>
        }
      />

      <Card className="flex-1 flex flex-col overflow-hidden">
        <CardHeader className="py-3 border-b">
          <CardTitle className="text-sm flex items-center gap-2">
            <Bot className="h-4 w-4" />
            {language === "ar" ? "محادثة جديدة" : "New Chat"}
            {sessionId && (
              <Badge variant="outline" className="text-xs">
                {sessionId.slice(0, 8)}
              </Badge>
            )}
          </CardTitle>
        </CardHeader>

        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
          {messages.length === 0 && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-muted-foreground space-y-3">
                <Bot className="h-14 w-14 mx-auto opacity-40" />
                <p className="text-base font-medium">
                  {language === "ar"
                    ? "مرحباً! أنا مساعدك الذكي في سهيل ٢ 🎓"
                    : "Hello! I'm your Suhil 2 AI Assistant 🎓"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {language === "ar"
                    ? "اسألني عن المتدربين، المدربين، الأقسام، الميزانية، الجودة وأكثر..."
                    : "Ask me about trainees, trainers, departments, budget, quality and more..."}
                </p>
                <div className="flex flex-wrap gap-2 justify-center mt-4 max-w-md mx-auto">
                  {filteredSuggestions.map((s) => {
                    const label = language === "ar" ? s.ar : s.en;
                    return (
                      <Button
                        key={label}
                        variant="outline"
                        size="sm"
                        className="text-xs"
                        onClick={() => setInput(label)}
                      >
                        {label}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "assistant" && (
                <div className="rounded-full bg-primary/10 h-8 w-8 flex items-center justify-center shrink-0">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
              )}
              <div
                className={`rounded-lg px-4 py-2.5 max-w-[80%] text-sm whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                }`}
              >
                {msg.content}
              </div>
              {msg.role === "user" && (
                <div className="rounded-full bg-secondary h-8 w-8 flex items-center justify-center shrink-0">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="rounded-full bg-primary/10 h-8 w-8 flex items-center justify-center">
                <Bot className="h-4 w-4 text-primary animate-pulse" />
              </div>
              <div className="bg-muted rounded-lg px-4 py-2.5 text-sm">
                <span className="animate-pulse">
                  {language === "ar" ? "جاري التفكير..." : "Thinking..."}
                </span>
              </div>
            </div>
          )}
        </CardContent>

        <div className="border-t p-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                language === "ar"
                  ? "اكتب سؤالك هنا..."
                  : "Type your question here..."
              }
              disabled={loading}
              autoFocus
            />
            <Button type="submit" size="icon" disabled={loading || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
