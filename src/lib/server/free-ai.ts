// Shared free AI chain — Sarathi, Expert and Interview Prep all use this.
// Order: env GEMINI_API_KEY / GROQ_API_KEY (free tiers, if owner adds one)
//   -> Kilo AI Gateway free model (no key, one retry)
//   -> GrexLabs free model (no key)
// Callers add their own offline fallback, so features never break.
// No keys are hardcoded and exposed repo keys are never used.

export type AiMsg = { role: "system" | "user" | "assistant"; content: string };

async function openAiCompatible(
  url: string,
  model: string,
  messages: AiMsg[],
  timeoutMs: number,
  apiKey?: string,
): Promise<string> {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
    },
    body: JSON.stringify({ model, messages, temperature: 0.7, max_tokens: 1800 }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`${model} ${res.status}`);
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content?.trim();
  if (!text || text.length < 20) throw new Error(`${model} empty`);
  return text;
}

async function askGemini(key: string, system: string, history: AiMsg[], question: string): Promise<string> {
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
        generationConfig: { temperature: 0.7, maxOutputTokens: 1800 },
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

/** Try every free provider; returns null when all are down (caller falls back offline). */
export async function askFreeAI(
  system: string,
  history: AiMsg[],
  question: string,
): Promise<{ text: string; source: string } | null> {
  const messages: AiMsg[] = [
    { role: "system", content: system },
    ...history.slice(-6),
    { role: "user", content: question },
  ];
  const providers: Array<{ name: string; run: () => Promise<string> }> = [];
  if (process.env.GEMINI_API_KEY) {
    providers.push({ name: "gemini", run: () => askGemini(process.env.GEMINI_API_KEY!, system, history.slice(-6), question) });
  }
  if (process.env.GROQ_API_KEY) {
    providers.push({
      name: "groq",
      run: () => openAiCompatible("https://api.groq.com/openai/v1/chat/completions", "llama-3.3-70b-versatile", messages, 20000, process.env.GROQ_API_KEY),
    });
  }
  providers.push({
    name: "kilo-free",
    run: async () => {
      try {
        return await openAiCompatible("https://ai-gateway.kilo.ai/api/v1/chat/completions", "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free", messages, 25000);
      } catch {
        return openAiCompatible("https://ai-gateway.kilo.ai/api/v1/chat/completions", "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free", messages, 25000);
      }
    },
  });
  providers.push({
    name: "grexlabs-free",
    run: () => openAiCompatible("https://www.grexlabs.in/api/v1/chat/completions", "auto:free", messages, 20000),
  });

  for (const provider of providers) {
    try {
      const text = await provider.run();
      return { text, source: provider.name };
    } catch {
      continue;
    }
  }
  return null;
}
