import { NextRequest, NextResponse } from "next/server";
import { sarathiBrain, detectLanguage, isCalculatorQuestion } from "@/lib/my-offline-ai/brain";

// Sarathi chat — free API chain, never breaks.
// Order: env GEMINI_API_KEY / GROQ_API_KEY (free tiers, if owner adds one)
//   -> Kilo AI Gateway free model (no key)
//   -> GrexLabs free model (no key)
//   -> offline brain (curated dairy/food knowledge + exact calculators)
// No free API is guaranteed for lifetime by anyone, so the chain plus the
// offline fallback is the permanent solution: a provider dies, the next one
// answers, and Sarathi always replies. Numeric/calculation questions are
// answered offline-first so numbers are always exact.

export const dynamic = "force-dynamic";
export const maxDuration = 60;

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

type Msg = { role: "system" | "user" | "assistant"; content: string };

async function openAiCompatible(
  url: string,
  model: string,
  messages: Msg[],
  timeoutMs: number,
  apiKey?: string,
): Promise<string> {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
    },
    body: JSON.stringify({ model, messages, temperature: 0.7, max_tokens: 1500 }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`${model} ${res.status}`);
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content?.trim();
  if (!text || text.length < 20) throw new Error(`${model} empty`);
  return text;
}

async function askGemini(key: string, system: string, history: Msg[], question: string): Promise<string> {
  const contents = [
    ...history.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    })),
    { role: "user", parts: [{ text: question }] },
  ];
  const res = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 1500 },
      }),
      signal: AbortSignal.timeout(20000),
    },
  );
  if (!res.ok) throw new Error(`gemini ${res.status}`);
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!text || text.length < 20) throw new Error("gemini empty");
  return text;
}

export async function POST(req: NextRequest) {
  const started = Date.now();
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages, slow down friend." }, { status: 429 });
  }
  let body: {
    question?: string;
    language?: string;
    userName?: string;
    history?: Array<{ role?: string; content?: string }>;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  const question = (body.question || "").slice(0, 2000).trim();
  if (!question) return NextResponse.json({ error: "Empty question" }, { status: 400 });
  const language = body.language || "English";
  const userName = (body.userName || "Dost").slice(0, 40);
  const history: Msg[] = (Array.isArray(body.history) ? body.history : [])
    .filter((m) => m && typeof m.content === "string" && m.content.trim())
    .slice(-6)
    .map((m) => ({
      role: m.role === "assistant" ? ("assistant" as const) : ("user" as const),
      content: String(m.content).slice(0, 1500),
    }));

  const offline = sarathiBrain(question, language, userName);
  const lang = detectLanguage(question, language);

  // Calculations: offline brain is exact — never let an LLM guess numbers.
  if (isCalculatorQuestion(question)) {
    return NextResponse.json({ ...offline, source: "offline-calculator", ms: Date.now() - started });
  }

  const system = `You are Sarathi, DairyHub's dairy and food expert chatbot — a smart friend with light humour, never rude, never boring.
Reply ONLY in ${lang}${lang === "English" ? " (pure English, no Hinglish words)" : " — Hinglish means ROMAN script only (like 'doodh garam karo'), NEVER Devanagari/Hindi script, mixed with English dairy terms, like a desi dost"}. User name: ${userName}. Write simple, correct science — no made-up mechanisms, no cholesterol/lutein type nonsense.
Answer DEEP and DETAILED: use short headings and bullets, give the principle, practical plant/lab steps, typical values with units, common mistakes, and one practical tip. Simple questions can be shorter; deep questions deserve a full detailed answer.
Accuracy rules: FDV = Flow Diversion Valve. HTST = 72°C for 15 seconds. UHT = 135-150°C for 2-5 seconds. Never invent FSSAI regulation numbers, amendment dates or legal limits — for FSSAI/legal values say "verify latest amendment at fssai.gov.in". No medical diagnosis. If unsure, say so honestly instead of guessing.
Ground your answer in this verified DairyHub note when relevant and do not contradict it: ${offline.matched ? offline.text : "(no offline note for this question)"}`;

  const messages: Msg[] = [
    { role: "system", content: system },
    ...history,
    { role: "user", content: question },
  ];

  const providers: Array<{ name: string; run: () => Promise<string> }> = [];
  if (process.env.GEMINI_API_KEY) {
    providers.push({
      name: "gemini",
      run: () => askGemini(process.env.GEMINI_API_KEY!, system, history, question),
    });
  }
  if (process.env.GROQ_API_KEY) {
    providers.push({
      name: "groq",
      run: () =>
        openAiCompatible(
          "https://api.groq.com/openai/v1/chat/completions",
          "llama-3.3-70b-versatile",
          messages,
          20000,
          process.env.GROQ_API_KEY,
        ),
    });
  }
  // Free, no-key providers (live-tested). Kilo gets one retry.
  providers.push({
    name: "kilo-free",
    run: async () => {
      try {
        return await openAiCompatible(
          "https://ai-gateway.kilo.ai/api/v1/chat/completions",
          "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
          messages,
          25000,
        );
      } catch {
        return openAiCompatible(
          "https://ai-gateway.kilo.ai/api/v1/chat/completions",
          "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
          messages,
          25000,
        );
      }
    },
  });
  providers.push({
    name: "grexlabs-free",
    run: () =>
      openAiCompatible("https://www.grexlabs.in/api/v1/chat/completions", "auto:free", messages, 20000),
  });

  for (const provider of providers) {
    try {
      const text = await provider.run();
      return NextResponse.json({
        text,
        suggestions: offline.suggestions,
        links: offline.links,
        matched: true,
        source: provider.name,
        ms: Date.now() - started,
      });
    } catch {
      // Provider down / quota / empty — next in chain answers.
      continue;
    }
  }

  // Every free API down — offline brain answers seamlessly. Sarathi never breaks.
  return NextResponse.json({ ...offline, source: "offline", ms: Date.now() - started });
}
