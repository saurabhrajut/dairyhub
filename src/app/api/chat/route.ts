import { NextRequest, NextResponse } from "next/server";
import { sarathiBrain, detectLanguage } from "@/lib/my-offline-ai/brain";

// Sarathi chat — hybrid brain.
// 1. Offline brain (curated dairy/food knowledge + calculators) always works.
// 2. If a FREE API key is set in server env (GEMINI_API_KEY from Google AI
//    Studio free tier, or GROQ_API_KEY from Groq free tier), answers are
//    upgraded by the LLM, grounded with the offline answer as context.
// Keys live only in server env — never in the client bundle, never in repo.

export const dynamic = "force-dynamic";

const hits = new Map<string, { count: number; reset: number }>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const rec = hits.get(ip);
  if (!rec || now > rec.reset) {
    hits.set(ip, { count: 1, reset: now + 60000 });
    return false;
  }
  rec.count += 1;
  return rec.count > 20;
}

async function askGemini(key: string, system: string, question: string): Promise<string> {
  const res = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: "user", parts: [{ text: question }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 900 },
      }),
      signal: AbortSignal.timeout(12000),
    },
  );
  if (!res.ok) throw new Error(`gemini ${res.status}`);
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("gemini empty");
  return text;
}

async function askGroq(key: string, system: string, question: string): Promise<string> {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: system },
        { role: "user", content: question },
      ],
      temperature: 0.7,
      max_tokens: 900,
    }),
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) throw new Error(`groq ${res.status}`);
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error("groq empty");
  return text;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages, slow down friend." }, { status: 429 });
  }
  let body: { question?: string; language?: string; userName?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  const question = (body.question || "").slice(0, 1000).trim();
  if (!question) return NextResponse.json({ error: "Empty question" }, { status: 400 });
  const language = body.language || "English";
  const userName = (body.userName || "Dost").slice(0, 40);

  const offline = sarathiBrain(question, language, userName);
  const lang = detectLanguage(question, language);

  const geminiKey = process.env.GEMINI_API_KEY;
  const groqKey = process.env.GROQ_API_KEY;
  if (!geminiKey && !groqKey) {
    return NextResponse.json({ ...offline, source: "offline" });
  }

  const system = `You are Sarathi, DairyHub's friendly dairy/food expert chatbot. Talk like a smart friend with light humour, never rude. Reply ONLY in ${lang}${lang === "English" ? " (no Hinglish words)" : " (Roman Hindi mixed with English dairy terms)"}. User name: ${userName}. Be accurate; for FSSAI/legal values add "verify latest amendment at fssai.gov.in". No medical diagnosis. Keep under 220 words unless a calculation needs steps. Ground your answer in this verified DairyHub note when relevant, do not contradict it: ${offline.text}`;

  try {
    const text = geminiKey
      ? await askGemini(geminiKey, system, question)
      : await askGroq(groqKey!, system, question);
    return NextResponse.json({
      text,
      suggestions: offline.suggestions,
      links: offline.links,
      matched: true,
      source: geminiKey ? "gemini" : "groq",
    });
  } catch {
    // Free API down / quota over — offline brain answers seamlessly.
    return NextResponse.json({ ...offline, source: "offline" });
  }
}
