import { NextRequest, NextResponse } from "next/server";
import { askFreeAI, type AiMsg } from "@/lib/server/free-ai";
import { sarathiBrain, detectLanguage } from "@/lib/my-offline-ai/brain";
import {
  selectOfflineQuestions,
  extractResumeKeywords,
  evaluateOfflineAnswer,
} from "@/lib/my-offline-ai/interview";

// Expert Support + Interview Prepper — same free chain as Sarathi:
// env Gemini/Groq (optional) -> Kilo free -> GrexLabs free -> offline bank.
// Resume text is used only for this request, never stored server-side.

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

function langRule(lang: string): string {
  return lang === "English"
    ? "Reply ONLY in pure English, no Hinglish words."
    : "Reply ONLY in Hinglish — ROMAN script only (like 'doodh garam karo'), NEVER Devanagari, mixed with English dairy terms, like a desi dost. Light humour, never rude.";
}

const ACCURACY =
  "Accuracy: FDV = Flow Diversion Valve. HTST = 72°C/15s. UHT = 135-150°C/2-5s. Never invent FSSAI regulation numbers, amendment dates or legal limits — say verify latest amendment at fssai.gov.in. No medical diagnosis. If unsure, say so honestly.";

function parseQuestions(text: string): Array<{ question: string; answer: string }> {
  const out: Array<{ question: string; answer: string }> = [];
  const blocks = text.split(/\n(?=Q\d+[:.)])/);
  for (const block of blocks) {
    const qm = block.match(/^Q\d+[:.)]\s*([\s\S]*?)(?=\nA\d+[:.)]|$)/);
    const am = block.match(/\nA\d+[:.)]\s*([\s\S]*?)(?=\nFOLLOW_UP:|$)/);
    if (qm && am && qm[1].trim() && am[1].trim()) {
      out.push({ question: qm[1].trim(), answer: am[1].trim() });
    }
  }
  return out.slice(0, 6);
}

export async function POST(req: NextRequest) {
  const started = Date.now();
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ error: "Too many requests, slow down friend." }, { status: 429 });

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const mode = String(body.mode || "expert");
  const language = String(body.language || "Hinglish");
  const history: AiMsg[] = (Array.isArray(body.history) ? body.history : [])
    .filter((m: any) => m && typeof m.content === "string" && m.content.trim())
    .slice(-6)
    .map((m: any) => ({
      role: m.role === "assistant" ? ("assistant" as const) : ("user" as const),
      content: String(m.content).slice(0, 1500),
    }));

  // ---------- Expert problem solving ----------
  if (mode === "expert") {
    const topic = String(body.topic || "Dairy & Food").slice(0, 120);
    const question = String(body.question || "").slice(0, 2000).trim();
    if (!question) return NextResponse.json({ error: "Empty question" }, { status: 400 });
    const lang = detectLanguage(question, language);
    const offline = sarathiBrain(question, language, "Dost");
    const system = `You are DairyHub's ${topic} expert — a smart friend with light humour. ${langRule(lang)}
Give a DEEP, structured solution: short headings, root cause / principle, practical plant/lab steps, typical values with units, common mistakes, and one practical tip. ${ACCURACY}
Ground in this verified DairyHub note when relevant, do not contradict it: ${offline.matched ? offline.text : "(none)"}`;
    const ai = await askFreeAI(system, history, question);
    if (ai) return NextResponse.json({ text: ai.text, source: ai.source, ms: Date.now() - started });
    return NextResponse.json({ text: offline.text, source: "offline", ms: Date.now() - started });
  }

  // ---------- Interview: generate tailored questions ----------
  if (mode === "interview-start") {
    const resumeText = String(body.resumeText || "").slice(0, 12000);
    const role = String(body.role || "QA").slice(0, 40);
    const companyType = String(body.companyType || "Dairy plant").slice(0, 60);
    const difficulty = String(body.difficulty || "Medium").slice(0, 20);
    const experienceLevel = String(body.experienceLevel || "Fresher Student").slice(0, 40);
    const lang = language === "English" ? "English" : "Hinglish";
    const skills = extractResumeKeywords(resumeText);

    const system = `You are an expert dairy/food interview coach. ${langRule(lang)}
Generate exactly 5 interview questions tailored to the resume for a ${role} role at a ${companyType}, ${difficulty} difficulty, candidate level ${experienceLevel}. Mix: 1 introduction/HR, 3 technical dairy/food questions based on resume skills (${skills.join(", ") || "general dairy"}), 1 situational/HR. For each, model answer POINTS (3-5 bullets) the candidate can speak.
Format EXACTLY:
Q1: [question]
A1: [model answer points]
Q2: ...
A2: ...
(up to Q5/A5)
FOLLOW_UP: [one short preparation tip]
${ACCURACY}`;
    const prompt = `Resume (use only skills/experience actually mentioned, do not invent employers or degrees):\n${resumeText || "(no resume text — general dairy/food candidate)"}\n\nGenerate the 5 tailored questions now.`;
    const ai = await askFreeAI(system, [], prompt);
    if (ai) {
      const questions = parseQuestions(ai.text);
      if (questions.length >= 3) {
        return NextResponse.json({ questions, skills, source: ai.source, ms: Date.now() - started });
      }
    }
    // Offline bank fallback — role + resume keyword matched, never breaks.
    const selected = selectOfflineQuestions(resumeText, experienceLevel, role, 5);
    const questions = selected.map((q) => ({
      question: lang === "Hinglish" ? q.q_hinglish : q.q_en,
      answer: lang === "Hinglish" ? q.a_hinglish : q.a_en,
      keyTerms: q.keyTerms,
      id: q.id,
    }));
    return NextResponse.json({ questions, skills, source: "offline-bank", ms: Date.now() - started });
  }

  // ---------- Interview: feedback on one answer ----------
  if (mode === "interview-feedback") {
    const question = String(body.question || "").slice(0, 1000);
    const modelAnswer = String(body.modelAnswer || "").slice(0, 2000);
    const userAnswer = String(body.userAnswer || "").slice(0, 3000).trim();
    const role = String(body.role || "QA").slice(0, 40);
    if (!question || !userAnswer) return NextResponse.json({ error: "Missing question/answer" }, { status: 400 });
    const lang = language === "English" ? "English" : "Hinglish";
    const system = `You are a friendly dairy/food interview coach for a ${role} role. ${langRule(lang)}
Evaluate the candidate answer: give Score: X/10 first, what was good, what key points were missing, then the improved model answer points. Encouraging dost tone, honest score. ${ACCURACY}`;
    const prompt = `Interview question: ${question}\nModel answer points: ${modelAnswer || "(use your knowledge)"}\nCandidate answer: ${userAnswer}\n\nGive score, feedback and improved answer.`;
    const ai = await askFreeAI(system, history, prompt);
    if (ai) return NextResponse.json({ text: ai.text, source: ai.source, ms: Date.now() - started });

    // Offline scoring by key-term coverage of the model answer.
    const terms = Array.from(
      new Set((modelAnswer.toLowerCase().match(/[a-z][a-z\-]{3,}/g) || []).filter((w) => !["with", "from", "that", "this", "should", "because", "during", "their", "which"].includes(w))),
    ).slice(0, 12);
    const fakeQ: any = { keyTerms: terms, keywords: [], a_en: modelAnswer, a_hinglish: modelAnswer };
    const result = evaluateOfflineAnswer(fakeQ, userAnswer, String(body.resumeText || ""), lang);
    const matched = terms.filter((t) => userAnswer.toLowerCase().includes(t)).length;
    const score = terms.length ? Math.max(2, Math.round((matched / terms.length) * 10)) : 5;
    return NextResponse.json({
      text: `Score: ${score}/10\n\n${result.feedback}`,
      source: "offline",
      ms: Date.now() - started,
    });
  }

  return NextResponse.json({ error: "Unknown mode" }, { status: 400 });
}
