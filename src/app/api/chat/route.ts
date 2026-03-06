import { createServerSupabaseClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT_AR = `أنت مساعد ذكي لمنصة سهيل ٢ — نظام إدارة الكلية التقنية (المؤسسة العامة للتدريب التقني والمهني).
يمكنك المساعدة في:
- الاستعلام عن الإجراءات والسياسات
- تتبع المهام والخطط التشغيلية
- معلومات عن الشؤون المالية والإدارية
- إرشادات القبول والتسجيل
- معايير الجودة والاعتماد
أجب باللغة العربية بشكل مختصر ومفيد.`;

const SYSTEM_PROMPT_EN = `You are an AI assistant for Suhil 2 — a TVTC Technical College management platform.
You can help with:
- Policies and procedures
- Task and operational plan tracking
- Financial and administrative info
- Admissions guidance
- Quality standards
Respond concisely in English.`;

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { message, sessionId, language = "ar" } = body;

  if (!message?.trim()) {
    return NextResponse.json({ error: "Message required" }, { status: 400 });
  }

  // Get or create session
  let activeSessionId = sessionId;
  if (!activeSessionId) {
    const { data: session } = await supabase
      .from("chat_sessions")
      .insert({
        user_id: user.id,
        title: message.slice(0, 50),
        language,
      })
      .select("id")
      .single();
    activeSessionId = session?.id;
  }

  if (!activeSessionId) {
    return NextResponse.json({ error: "Failed to create session" }, { status: 500 });
  }

  // Save user message
  await supabase.from("chat_messages").insert({
    session_id: activeSessionId,
    role: "user",
    content: message,
  });

  // Generate AI response (placeholder — replace with actual AI API call)
  const systemPrompt = language === "ar" ? SYSTEM_PROMPT_AR : SYSTEM_PROMPT_EN;
  const aiResponse = language === "ar"
    ? `شكراً لسؤالك. هذا رد تجريبي — سيتم ربط النظام بنموذج ذكاء اصطناعي قريباً.\n\nسؤالك: "${message}"\n\nللحصول على إجابة دقيقة، يرجى التواصل مع الجهة المختصة في الكلية.`
    : `Thank you for your question. This is a placeholder response — an AI model will be connected soon.\n\nYour question: "${message}"\n\nFor an accurate answer, please contact the relevant department.`;

  // Save assistant response
  await supabase.from("chat_messages").insert({
    session_id: activeSessionId,
    role: "assistant",
    content: aiResponse,
    metadata: { model: "placeholder", systemPrompt: systemPrompt.slice(0, 100) },
  });

  return NextResponse.json({
    sessionId: activeSessionId,
    response: aiResponse,
  });
}
