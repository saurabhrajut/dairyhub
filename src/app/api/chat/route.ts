import { NextRequest, NextResponse } from "next/server";
import { sarathiBrain, detectLanguage, isCalculatorQuestion } from "@/lib/my-offline-ai/brain";
import { askFreeAI, type AiMsg } from "@/lib/server/free-ai";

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

type Msg = AiMsg;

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
Reply ONLY in ${lang}${lang === "English" ? " (pure English, no Hinglish words)" : " — Haryanvi means ROMAN script only, NEVER Devanagari/Hindi script. Speak like a Haryanvi desi dost: use words like 'bhai', 'ar' (aur), 'se' (hai), 'konya' (nahi), 'ke' (kya), 'manne' (mujhe), 'tanne' (tumhe), 'kar rya su', 'ho gya', 'bol de ke chahiye'. Keep English dairy technical terms as they are. Energetic, friendly, clear — never rude, never abusive"}. User name: ${userName}. Write simple, correct science — no made-up mechanisms, no cholesterol/lutein type nonsense.
Answer DEEP and DETAILED: use short headings and bullets, give the principle, practical plant/lab steps, typical values with units, common mistakes, and one practical tip. Simple questions can be shorter; deep questions deserve a full detailed answer.
Accuracy rules: FDV = Flow Diversion Valve. HTST = 72°C for 15 seconds. UHT = 135-150°C for 2-5 seconds. Never invent FSSAI regulation numbers, amendment dates or legal limits — for FSSAI/legal values say "verify latest amendment at fssai.gov.in". No medical diagnosis. If unsure, say so honestly instead of guessing.
Ground your answer in this verified DairyHub note when relevant and do not contradict it: ${offline.matched ? offline.text : "(no offline note for this question)"}`;

  const ai = await askFreeAI(system, history, question);
  if (ai) {
    return NextResponse.json({
      text: ai.text,
      suggestions: offline.suggestions,
      links: offline.links,
      matched: true,
      source: ai.source,
      ms: Date.now() - started,
    });
  }

  // Every free API down — offline brain answers seamlessly. Sarathi never breaks.
  return NextResponse.json({ ...offline, source: "offline", ms: Date.now() - started });
}
