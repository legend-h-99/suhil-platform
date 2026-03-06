"use client";

import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/page-header";
import {
  Bot,
  Send,
  User,
  Globe,
  Trash2,
  Copy,
  Check,
  Sparkles,
  Clock,
  BarChart3,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";
import { useRBAC } from "@/lib/rbac/use-rbac";

// ─── Role display names for greeting ──────────────────────
const ROLE_NAMES: Record<string, { ar: string; en: string }> = {
  college_dean: { ar: "عميد الكلية", en: "College Dean" },
  vice_dean_trainees: { ar: "وكيل شؤون المتدربين", en: "Vice Dean for Trainees" },
  vice_dean_training: { ar: "وكيل شؤون التدريب", en: "Vice Dean for Training" },
  vice_dean_quality: { ar: "وكيل الجودة والتطوير", en: "Vice Dean for Quality" },
  council_secretary: { ar: "أمين المجلس", en: "Council Secretary" },
  department_head: { ar: "رئيس القسم", en: "Department Head" },
  trainer: { ar: "مدرب", en: "Trainer" },
  finance_head: { ar: "رئيس الشؤون المالية", en: "Finance Head" },
  registrar: { ar: "مسجل القبول", en: "Registrar" },
};

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  followUp?: { ar: string; en: string }[];
}

/** Quick-access suggestions mapped to route prefixes for RBAC filtering */
const SUGGESTIONS: { ar: string; en: string; routes: string[] }[] = [
  { ar: "📊 ملخص يومي", en: "📊 Daily summary", routes: ["/dashboard"] },
  { ar: "🔔 ما يحتاج اهتمام؟", en: "🔔 What needs attention?", routes: ["/dashboard"] },
  { ar: "💡 توصيات ذكية", en: "💡 Smart recommendations", routes: ["/dashboard"] },
  { ar: "🏫 نظرة عامة على الكلية", en: "🏫 College overview", routes: ["/dashboard"] },
  { ar: "📊 كم عدد المتدربين؟", en: "📊 How many trainees?", routes: ["/admissions", "/coop-training"] },
  { ar: "👨‍🏫 المدربين", en: "👨‍🏫 Trainers", routes: ["/hr"] },
  { ar: "🏛️ الأقسام التدريبية", en: "🏛️ Departments", routes: ["/training-sections", "/hr"] },
  { ar: "💰 حالة الميزانية", en: "💰 Budget status", routes: ["/finance"] },
  { ar: "🏅 معايير الجودة", en: "🏅 Quality standards", routes: ["/quality"] },
  { ar: "✅ المهام", en: "✅ Tasks", routes: ["/tasks"] },
];

/** Format timestamp to readable time */
function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString("ar-SA", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Copy button component */
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-foreground p-1 rounded"
      title="نسخ"
    >
      {copied ? <Check className="h-3 w-3 text-green-500" /> : <Copy className="h-3 w-3" />}
    </button>
  );
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [language, setLanguage] = useState<"ar" | "en">("ar");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { canVisit, roleKey } = useRBAC();

  const roleName = ROLE_NAMES[roleKey];

  /** Filter quick-access suggestions by what the user's role can access */
  const filteredSuggestions = useMemo(
    () => SUGGESTIONS.filter((s) => s.routes.some((r) => canVisit(r))),
    [canVisit],
  );

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const sendMessage = useCallback(async (text?: string) => {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;

    if (!text) setInput("");
    setMessages((prev) => [...prev, { role: "user", content: msg, timestamp: Date.now() }]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, sessionId, language, roleKey }),
      });
      const data = await res.json();

      if (data.sessionId) setSessionId(data.sessionId);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.response ?? data.error ?? "حدث خطأ",
          timestamp: Date.now(),
          followUp: data.followUp,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: language === "ar" ? "عذراً، حدث خطأ في الاتصال." : "Sorry, connection error.",
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setLoading(false);
      // Focus input after response
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [input, loading, sessionId, language, roleKey]);

  const clearChat = () => {
    setMessages([]);
    setSessionId(null);
    inputRef.current?.focus();
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <PageHeader
        title={language === "ar" ? "المساعد الذكي" : "AI Assistant"}
        description={
          language === "ar"
            ? "اسأل أي سؤال عن أنظمة الكلية — مدعوم بالذكاء الاصطناعي"
            : "Ask any question about college systems — AI powered"
        }
        actions={
          <div className="flex items-center gap-2">
            {messages.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={clearChat}
                className="text-muted-foreground"
              >
                <Trash2 className="h-4 w-4 ml-1" />
                {language === "ar" ? "محادثة جديدة" : "New Chat"}
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLanguage((l) => (l === "ar" ? "en" : "ar"))}
            >
              <Globe className="h-4 w-4 ml-1" />
              {language === "ar" ? "English" : "عربي"}
            </Button>
          </div>
        }
      />

      <Card className="flex-1 flex flex-col overflow-hidden">
        <CardHeader className="py-3 border-b">
          <CardTitle className="text-sm flex items-center gap-2">
            <div className="relative">
              <Bot className="h-4 w-4" />
              <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-green-500" />
            </div>
            <span>{language === "ar" ? "سهيل — المساعد الذكي" : "Suhil — AI Assistant"}</span>
            <Badge variant="secondary" className="text-[10px] font-normal">
              <Sparkles className="h-3 w-3 ml-0.5" />
              {language === "ar" ? "ذكاء اصطناعي" : "AI"}
            </Badge>
            {sessionId && (
              <Badge variant="outline" className="text-[10px] mr-auto">
                {messages.length} {language === "ar" ? "رسائل" : "messages"}
              </Badge>
            )}
          </CardTitle>
        </CardHeader>

        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
          {/* ── Empty state: personalized welcome ── */}
          {messages.length === 0 && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-muted-foreground space-y-4 max-w-lg mx-auto">
                <div className="relative mx-auto w-16 h-16">
                  <div className="absolute inset-0 bg-primary/10 rounded-2xl animate-pulse" />
                  <Bot className="h-10 w-10 absolute inset-0 m-auto text-primary/60" />
                </div>

                <div className="space-y-1">
                  <p className="text-lg font-semibold text-foreground">
                    {language === "ar"
                      ? `مرحباً${roleName ? ` يا ${roleName.ar}` : ""}! 👋`
                      : `Hello${roleName ? ` ${roleName.en}` : ""}! 👋`}
                  </p>
                  <p className="text-sm">
                    {language === "ar"
                      ? "أنا سهيل، مساعدك الذكي في منصة إدارة الكلية التقنية"
                      : "I'm Suhil, your AI assistant for the Technical College platform"}
                  </p>
                </div>

                {/* ── Quick action cards ── */}
                <div className="grid grid-cols-2 gap-2 mt-4">
                  <button
                    onClick={() => sendMessage(language === "ar" ? "ملخص يومي" : "daily summary")}
                    className="flex items-center gap-2 p-3 rounded-lg border bg-card hover:bg-accent text-right transition-colors"
                  >
                    <BarChart3 className="h-5 w-5 text-blue-500 shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-foreground">
                        {language === "ar" ? "ملخص يومي" : "Daily Summary"}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {language === "ar" ? "نظرة شاملة على اليوم" : "Overview of today"}
                      </p>
                    </div>
                  </button>
                  <button
                    onClick={() => sendMessage(language === "ar" ? "ما الذي يحتاج اهتمام؟" : "what needs attention?")}
                    className="flex items-center gap-2 p-3 rounded-lg border bg-card hover:bg-accent text-right transition-colors"
                  >
                    <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-foreground">
                        {language === "ar" ? "تنبيهات" : "Alerts"}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {language === "ar" ? "بنود تحتاج اهتمامك" : "Items needing attention"}
                      </p>
                    </div>
                  </button>
                  <button
                    onClick={() => sendMessage(language === "ar" ? "توصيات" : "recommendations")}
                    className="flex items-center gap-2 p-3 rounded-lg border bg-card hover:bg-accent text-right transition-colors"
                  >
                    <Lightbulb className="h-5 w-5 text-green-500 shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-foreground">
                        {language === "ar" ? "توصيات ذكية" : "Smart Tips"}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {language === "ar" ? "اقتراحات لتحسين الأداء" : "Performance suggestions"}
                      </p>
                    </div>
                  </button>
                  <button
                    onClick={() => sendMessage(language === "ar" ? "نظرة عامة على الكلية" : "college overview")}
                    className="flex items-center gap-2 p-3 rounded-lg border bg-card hover:bg-accent text-right transition-colors"
                  >
                    <Clock className="h-5 w-5 text-purple-500 shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-foreground">
                        {language === "ar" ? "نظرة عامة" : "Overview"}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {language === "ar" ? "إحصائيات الكلية" : "College statistics"}
                      </p>
                    </div>
                  </button>
                </div>

                <Separator className="my-3" />

                {/* ── Filtered suggestion chips ── */}
                <div className="flex flex-wrap gap-1.5 justify-center">
                  {filteredSuggestions.slice(4).map((s) => {
                    const label = language === "ar" ? s.ar : s.en;
                    return (
                      <Button
                        key={label}
                        variant="outline"
                        size="sm"
                        className="text-xs h-7"
                        onClick={() => sendMessage(label)}
                      >
                        {label}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ── Message list ── */}
          {messages.map((msg, i) => (
            <div key={i} className="group">
              <div
                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="rounded-full bg-primary/10 h-8 w-8 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                )}
                <div className="flex flex-col gap-1 max-w-[80%]">
                  <div
                    className={`rounded-lg px-4 py-2.5 text-sm whitespace-pre-wrap ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    {msg.content}
                  </div>
                  {/* ── Timestamp + Copy ── */}
                  <div className={`flex items-center gap-1 text-[10px] text-muted-foreground ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}>
                    <span>{formatTime(msg.timestamp)}</span>
                    <CopyButton text={msg.content} />
                  </div>
                </div>
                {msg.role === "user" && (
                  <div className="rounded-full bg-secondary h-8 w-8 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>

              {/* ── Follow-up suggestion chips ── */}
              {msg.role === "assistant" && msg.followUp && msg.followUp.length > 0 && i === messages.length - 1 && (
                <div className="flex flex-wrap gap-1.5 mr-11 mt-2">
                  {msg.followUp.map((fu) => {
                    const label = language === "ar" ? fu.ar : fu.en;
                    return (
                      <Button
                        key={label}
                        variant="outline"
                        size="sm"
                        className="text-xs h-7 border-dashed"
                        onClick={() => sendMessage(label)}
                        disabled={loading}
                      >
                        {label}
                      </Button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}

          {/* ── Loading indicator ── */}
          {loading && (
            <div className="flex gap-3">
              <div className="rounded-full bg-primary/10 h-8 w-8 flex items-center justify-center">
                <Bot className="h-4 w-4 text-primary animate-pulse" />
              </div>
              <div className="bg-muted rounded-lg px-4 py-2.5 text-sm">
                <span className="inline-flex items-center gap-1">
                  <span className="animate-bounce" style={{ animationDelay: "0ms" }}>●</span>
                  <span className="animate-bounce" style={{ animationDelay: "150ms" }}>●</span>
                  <span className="animate-bounce" style={{ animationDelay: "300ms" }}>●</span>
                </span>
              </div>
            </div>
          )}
        </CardContent>

        {/* ── Input area ── */}
        <div className="border-t p-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex gap-2"
          >
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                language === "ar"
                  ? "اكتب سؤالك هنا... (مثال: ملخص يومي، توصيات، المتدربين)"
                  : "Type your question... (e.g., daily summary, recommendations, trainees)"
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
