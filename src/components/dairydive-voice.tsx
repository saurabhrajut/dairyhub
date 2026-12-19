"use client";
// DairyDive — DairyHub voice assistant. Bolkar app control karo:
// sections kholo, search, SNF calculation, jobs, language switch.
// Mic sirf tap par chalta hai; koi recording store nahi hoti.
import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Mic, MicOff, Send, Sparkles, Volume2, VolumeX, X } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { TOPIC_SLUGS } from "@/lib/topic-slugs";

type VoiceMode = "auto" | "hindi" | "english" | "haryanvi";
type Style = "en" | "hi" | "haryanvi";

const SECTIONS: Array<{ id: string; name: string; nameHi: string; keys: string[] }> = [
  { id: "job-launchpad", name: "Jobs", nameHi: "Naukri", keys: ["job", "jobs", "naukri", "vacancy", "rozgar", "नौकरी", "जॉब"] },
  { id: "food-testing", name: "Food Testing", nameHi: "Food Testing", keys: ["food testing", "food test", "khana test", "फूड टेस्टिंग"] },
  { id: "microbiology", name: "Microbiology", nameHi: "Microbiology", keys: ["microbiology", "micro", "bacteria", "माइक्रोबायोलॉजी"] },
  { id: "adulteration", name: "Adulteration", nameHi: "Milawat", keys: ["adulteration", "milawat", "milavat", "मिलावट"] },
  { id: "lab-equipments", name: "Lab Equipments", nameHi: "Lab Equipments", keys: ["lab equipment", "equipment", "equipments", "upkaran", "उपकरण"] },
  { id: "lab-calculations", name: "Lab Calculations", nameHi: "Lab Calculations", keys: ["lab calculation", "calculator", "calculations", "hisaab", "कैलकुलेटर"] },
  { id: "production-calculations", name: "Production Calculations", nameHi: "Production Calculations", keys: ["production calculation", "production hisaab"] },
  { id: "resume-maker", name: "Resume Builder", nameHi: "Resume Builder", keys: ["resume", "cv", "रिज़्यूमे"] },
  { id: "sarathi-bot", name: "Sarathi AI", nameHi: "Sarathi AI", keys: ["sarathi", "interview", "mock interview", "सारथी", "इंटरव्यू"] },
  { id: "expert-support", name: "Expert Support", nameHi: "Expert Support", keys: ["expert", "expert support"] },
  { id: "milk-chemistry", name: "Milk Chemistry", nameHi: "Milk Chemistry", keys: ["milk chemistry", "doodh chemistry", "chemistry"] },
  { id: "compositional-analysis", name: "Compositional Analysis", nameHi: "Compositional Analysis", keys: ["compositional", "composition analysis"] },
  { id: "fssai-standards", name: "FSSAI Standards", nameHi: "FSSAI Standards", keys: ["fssai", "standard", "standards"] },
  { id: "quality-concept", name: "Quality Concepts", nameHi: "Quality Concepts", keys: ["quality", "haccp", "iso"] },
  { id: "std2", name: "Advanced Standardization", nameHi: "Standardization", keys: ["standardization", "standardisation", "pearson"] },
  { id: "processing", name: "Dairy Processing", nameHi: "Dairy Processing", keys: ["processing", "pasteurization", "pasteurisation", "htst", "uht"] },
  { id: "products-processing", name: "Products Processing", nameHi: "Products Processing", keys: ["paneer", "ghee", "butter", "cheese", "product"] },
  { id: "cip-process", name: "CIP Process", nameHi: "CIP", keys: ["cip", "cleaning"] },
  { id: "water-testing", name: "Water Testing", nameHi: "Water Testing", keys: ["water testing", "pani test", "water"] },
  { id: "test-series", name: "Test Series", nameHi: "Test Series", keys: ["test series", "exam", "mcq", "mock test"] },
  { id: "calibration", name: "Calibration", nameHi: "Calibration", keys: ["calibration"] },
  { id: "chromatography", name: "Chromatography", nameHi: "Chromatography", keys: ["chromatography", "hplc"] },
  { id: "packaging-testing", name: "Packaging Testing", nameHi: "Packaging Testing", keys: ["packaging", "package"] },
  { id: "etp", name: "ETP", nameHi: "ETP", keys: ["etp", "effluent"] },
  { id: "industry", name: "Dairy Industry", nameHi: "Dairy Industry", keys: ["dairy industry", "industry"] },
];

const SUGGESTIONS = [
  "Naukri dikha", "SNF nikaal CLR 28 fat 4.5", "Microbiology khol",
  "Food testing khol", "Resume banao", "English kar de", "Kya kar sakte ho?",
];

function detectStyle(text: string, mode: VoiceMode): Style {
  if (mode === "english") return "en";
  if (mode === "haryanvi") return "haryanvi";
  if (mode === "hindi") return "hi";
  const t = text.toLowerCase();
  if (/(ke kar|kardyo|dikhaiyo|bataiyo|mhare|thaare|kukar|ke haal|ram ram|bhai ke)/.test(t)) return "haryanvi";
  if (/[\u0900-\u097F]/.test(text) || /(khol|dikha|bata|nikaal|nikal|kar de|karo|chahiye|hai|mera|mujhe|naukri|milawat|doodh|pani)/.test(t)) return "hi";
  return "en";
}

export function DairyDiveVoice() {
  const router = useRouter();
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [reply, setReply] = useState("");
  const [typed, setTyped] = useState("");
  const [mode, setMode] = useState<VoiceMode>("auto");
  const [muted, setMuted] = useState(false);
  const [supported, setSupported] = useState(true);
  const recRef = useRef<any>(null);
  const mutedRef = useRef(false);
  mutedRef.current = muted;
  const hi = language === "hi";

  useEffect(() => {
    const w = window as any;
    setSupported(!!(w.SpeechRecognition || w.webkitSpeechRecognition));
    const saved = localStorage.getItem("dairydive-mode") as VoiceMode | null;
    if (saved) setMode(saved);
  }, []);

  const speak = useCallback((text: string, style: Style) => {
    if (mutedRef.current || typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const clean = text.replace(/[*#_`>]/g, "").replace(/https?:\/\/\S+/g, "").slice(0, 700);
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = style === "en" ? "en-IN" : "hi-IN";
    const voices = window.speechSynthesis.getVoices();
    const v = voices.find((x) => x.lang?.toLowerCase().startsWith(style === "en" ? "en-in" : "hi"))
      || voices.find((x) => x.lang?.toLowerCase().startsWith(style === "en" ? "en" : "hi"));
    if (v) u.voice = v;
    u.rate = 1.02;
    window.speechSynthesis.speak(u);
  }, []);

  const say = useCallback((en: string, hiText: string, style: Style, haryanvi?: string) => {
    const text = style === "en" ? en : style === "haryanvi" ? (haryanvi || hiText) : hiText;
    setReply(text);
    speak(text, style);
    return text;
  }, [speak]);

  const dispatch = useCallback((detail: Record<string, string>) => {
    if (pathname !== "/") {
      sessionStorage.setItem("dairydive-pending", JSON.stringify(detail));
      router.push("/");
    } else {
      window.dispatchEvent(new CustomEvent("dairydive:command", { detail }));
    }
  }, [pathname, router]);

  const openSection = useCallback((id: string, name: string, nameHi: string, style: Style) => {
    dispatch({ action: "open-topic", id });
    say(`Opening ${name}.`, `${nameHi} khol raha hoon.`, style, `Lo bhai, ${nameHi} khol diya.`);
    setTimeout(() => setOpen(false), 900);
  }, [dispatch, say]);

  const runCommand = useCallback(async (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    setTranscript(text);
    const t = text.toLowerCase();
    const style = detectStyle(text, mode);

    // Help
    if (/(kya kar sakte|help|madad|ke kar sake|commands|kya kya)/.test(t)) {
      say("I can open any section, search topics and jobs, calculate SNF from CLR and fat, switch language, and answer dairy questions. Try: Microbiology khol, or SNF nikaal CLR 28 fat 4.5.",
        "Main koi bhi section khol sakta hoon, topic aur naukri search kar sakta hoon, CLR aur fat se SNF nikaal sakta hoon, language badal sakta hoon aur dairy sawalon ke jawab de sakta hoon. Bolo: Microbiology khol, ya SNF nikaal CLR 28 fat 4.5.",
        style,
        "Bhai, main section khol dun, naukri dhund dun, SNF ka hisaab laga dun, language badal dun ar dairy ke sawalan ke jawab bhi de dun. Bas bol de ke chahiye.");
      return;
    }
    // Language switch
    if (/(english|angrezi|अंग्रेज़ी)/.test(t) && /(kar|karo|change|switch|mein|me|set)/.test(t)) {
      setLanguage("en"); say("Done. Language is now English.", "Ho gaya, language English kar di.", "en"); return;
    }
    if (/(hinglish|hindi|हिंदी|हिन्दी)/.test(t) && /(kar|karo|change|switch|mein|me|set)/.test(t)) {
      setLanguage("hi"); say("Done. Language is now Hinglish.", "Ho gaya, language Hinglish kar di.", "hi"); return;
    }
    // SNF calculation
    if (/(snf|clr)/.test(t)) {
      const nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(Number);
      const clrM = t.match(/clr\s*(?:is|=|:)?\s*(\d+(?:\.\d+)?)/);
      const fatM = t.match(/fat\s*(?:is|=|:)?\s*(\d+(?:\.\d+)?)/);
      const clr = clrM ? Number(clrM[1]) : nums[0];
      const fat = fatM ? Number(fatM[1]) : nums[1];
      if (clr && fat) {
        const richmond = clr / 4 + 0.21 * fat + 0.36;
        const modified = clr / 4 + 0.25 * fat + 0.72;
        say(`CLR ${clr}, Fat ${fat} percent. SNF by Richmond formula is ${richmond.toFixed(2)} percent. By Modified pricing formula, ${modified.toFixed(2)} percent. Total solids about ${(fat + richmond).toFixed(2)} percent.`,
          `CLR ${clr}, Fat ${fat} percent. Richmond formula se SNF ${richmond.toFixed(2)} percent hai. Modified pricing formula se ${modified.toFixed(2)} percent. Total solids lagbhag ${(fat + richmond).toFixed(2)} percent.`,
          style,
          `Sun bhai, CLR ${clr} ar fat ${fat} percent. Richmond te SNF ${richmond.toFixed(2)} percent bane hai, Modified pricing te ${modified.toFixed(2)} percent.`);
        return;
      }
      say("Please say CLR and fat, for example: SNF nikaal CLR 28 fat 4.5.",
        "CLR aur fat dono bolo, jaise: SNF nikaal CLR 28 fat 4.5.", style);
      return;
    }
    // Job search with keyword
    if (/(naukri|job|vacancy|rozgar|नौकरी)/.test(t)) {
      const kw = t.replace(/.*?(naukri|jobs?|vacancy|rozgar)\s*(dikha|dikhao|show|search|dhund|dhoond|mein|me|for|ki|ke)?\s*/i, "")
        .replace(/(khol|open|dikha|dikhao|show|please|karo|kar de)\s*$/i, "").trim();
      if (kw && kw.length > 2 && !/^(dikha|khol|show|open)$/.test(kw)) {
        sessionStorage.setItem("dairydive-job-query", kw);
        openSection("job-launchpad", `Jobs for ${kw}`, `${kw} ki naukri`, style);
      } else {
        openSection("job-launchpad", "Jobs", "Naukri", style);
      }
      return;
    }
    // Tabs / navigation
    if (/(profile|प्रोफ़ाइल)/.test(t)) { router.push("/profile"); say("Opening your profile.", "Profile khol raha hoon.", style); setTimeout(() => setOpen(false), 900); return; }
    if (/(bookmark|saved|pasandeeda)/.test(t)) { dispatch({ action: "tab", tab: "bookmarks" }); say("Opening bookmarks.", "Bookmarks khol raha hoon.", style); setTimeout(() => setOpen(false), 900); return; }
    if (/(tools|tool|upkaran wale)/.test(t) && !/(equipment)/.test(t)) { dispatch({ action: "tab", tab: "tools" }); say("Opening tools.", "Tools khol raha hoon.", style); setTimeout(() => setOpen(false), 900); return; }
    if (/(home|ghar|main page|band karo|close|wapas|back)/.test(t)) {
      dispatch({ action: "close-topic" }); dispatch({ action: "tab", tab: "home" });
      say("Back to home.", "Home par aa gaye.", style); setTimeout(() => setOpen(false), 900); return;
    }
    // Section open (longest key match wins)
    let best: (typeof SECTIONS)[number] | null = null; let bestLen = 0;
    for (const s of SECTIONS) for (const k of s.keys) {
      if (t.includes(k) && k.length > bestLen) { best = s; bestLen = k.length; }
    }
    const wantsOpen = /(khol|open|dikha|show|jao|le chal|banao|banana|start|shuru|चालू|खोल|दिखा)/.test(t) || t.split(/\s+/).length <= 3;
    if (best && wantsOpen) { openSection(best.id, best.name, best.nameHi, style); return; }
    // Topic search
    const searchM = t.match(/(?:search|dhund|dhoond|find)\s+(.+)/);
    if (searchM) {
      const q = searchM[1].replace(/(karo|kar de|please)$/, "").trim();
      dispatch({ action: "search", query: q });
      say(`Searching for ${q}.`, `${q} search kar raha hoon.`, style);
      setTimeout(() => setOpen(false), 900); return;
    }
    // Unknown → Sarathi AI
    setThinking(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text, language: style === "en" ? "English" : "Hinglish", userName: "Dost", history: [] }),
        signal: AbortSignal.timeout(60000),
      });
      const data = res.ok ? await res.json() : null;
      const ans = (data?.text || "").replace(/[*#_`]/g, "").trim();
      if (ans) { setReply(ans); speak(ans, style); }
      else say("I could not answer that. Try asking about a section, or say help.",
        "Iska jawab nahi mila. Koi section bolo, ya bolo: kya kar sakte ho.", style);
    } catch {
      say("Network issue. Please try again.", "Network me dikkat hai, phir se bolo.", style);
    } finally { setThinking(false); }
  }, [mode, dispatch, openSection, router, say, setLanguage, speak]);

  const startListening = useCallback(() => {
    const w = window as any;
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) { setSupported(false); return; }
    try { recRef.current?.stop(); } catch { /* noop */ }
    const rec = new SR();
    rec.lang = mode === "english" ? "en-IN" : "hi-IN";
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    rec.onresult = (e: any) => {
      let finalText = ""; let interim = "";
      for (const r of e.results) { if (r.isFinal) finalText += r[0].transcript; else interim += r[0].transcript; }
      setTranscript(finalText || interim);
      if (finalText) { setListening(false); runCommand(finalText); }
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recRef.current = rec;
    setTranscript(""); setReply("");
    setListening(true);
    try { rec.start(); } catch { setListening(false); }
  }, [mode, runCommand]);

  const stopListening = () => { try { recRef.current?.stop(); } catch { /* noop */ } setListening(false); };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="DairyDive voice assistant"
        className="fixed bottom-24 left-4 z-[110] flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 py-2.5 pl-3 pr-4 text-sm font-black text-white shadow-2xl shadow-violet-500/40 transition hover:scale-105 active:scale-95">
        <span className="relative flex h-6 w-6 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40" />
          <Mic className="relative h-4 w-4" />
        </span>
        DairyDive
      </button>

      {open && (
        <div className="fixed inset-0 z-[200] flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="dialog" aria-label="DairyDive voice assistant">
          <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-gradient-to-b from-indigo-950 via-violet-950 to-slate-950 p-5 text-white shadow-2xl sm:rounded-3xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="flex items-center gap-2 text-lg font-black"><Sparkles className="h-5 w-5 text-fuchsia-300" /> DairyDive</p>
                <p className="text-xs text-violet-200">{hi ? "Bolkar app chalao — Hindi, English, Haryanvi" : "Control DairyHub by voice — Hindi, English, Haryanvi"}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" aria-label="Mute voice" onClick={() => { setMuted(!muted); if (!muted) window.speechSynthesis?.cancel(); }}
                  className="rounded-full bg-white/10 p-2 hover:bg-white/20">{muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}</button>
                <button type="button" aria-label="Close DairyDive" onClick={() => { stopListening(); window.speechSynthesis?.cancel(); setOpen(false); }}
                  className="rounded-full bg-white/10 p-2 hover:bg-white/20"><X className="h-4 w-4" /></button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {([["auto", "Auto"], ["hindi", "Hindi/Hinglish"], ["english", "English"], ["haryanvi", "Haryanvi"]] as Array<[VoiceMode, string]>).map(([m, label]) => (
                <button key={m} type="button" onClick={() => { setMode(m); localStorage.setItem("dairydive-mode", m); }}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold ${mode === m ? "bg-fuchsia-500 text-white" : "bg-white/10 text-violet-100 hover:bg-white/20"}`}>{label}</button>
              ))}
            </div>

            <div className="mt-6 flex flex-col items-center">
              <button type="button" onClick={listening ? stopListening : startListening}
                aria-label={listening ? "Stop listening" : "Start listening"}
                className={`relative flex h-24 w-24 items-center justify-center rounded-full shadow-2xl transition active:scale-95 ${listening ? "bg-rose-500 shadow-rose-500/50" : "bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-violet-500/50"}`}>
                {listening && <span className="absolute inset-0 animate-ping rounded-full bg-rose-400/50" />}
                {listening ? <MicOff className="relative h-10 w-10" /> : <Mic className="relative h-10 w-10" />}
              </button>
              <p className="mt-3 text-sm font-semibold text-violet-100">
                {listening ? (hi ? "Sun raha hoon… bolo" : "Listening… speak now")
                  : thinking ? (hi ? "Soch raha hoon…" : "Thinking…")
                  : supported ? (hi ? "Mic dabao aur bolo" : "Tap the mic and speak")
                  : (hi ? "Is browser me voice nahi hai — neeche type karo" : "Voice not supported here — type below")}
              </p>
              {listening && (
                <div className="mt-2 flex h-6 items-end gap-1" aria-hidden>
                  {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                    <span key={i} className="w-1.5 animate-pulse rounded bg-fuchsia-300" style={{ height: `${8 + ((i * 7) % 16)}px`, animationDelay: `${i * 0.12}s` }} />
                  ))}
                </div>
              )}
            </div>

            {transcript && (
              <div className="mt-4 rounded-2xl bg-white/10 p-3">
                <p className="text-[10px] font-black uppercase tracking-wider text-violet-300">{hi ? "Tumne kaha" : "You said"}</p>
                <p className="mt-1 text-sm font-semibold">{transcript}</p>
              </div>
            )}
            {reply && (
              <div className="mt-2 rounded-2xl bg-fuchsia-500/15 p-3 ring-1 ring-fuchsia-400/30">
                <p className="text-[10px] font-black uppercase tracking-wider text-fuchsia-300">DairyDive</p>
                <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed">{reply}</p>
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => runCommand(s)}
                  className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-violet-100 hover:bg-white/20">{s}</button>
              ))}
            </div>

            <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (typed.trim()) { runCommand(typed); setTyped(""); } }}>
              <input value={typed} onChange={(e) => setTyped(e.target.value)}
                placeholder={hi ? "Ya yahan type karo…" : "Or type here…"}
                className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-violet-300 focus:outline-none focus:ring-2 focus:ring-fuchsia-400" />
              <button type="submit" aria-label="Send command" className="rounded-full bg-fuchsia-500 p-2.5 hover:bg-fuchsia-400"><Send className="h-4 w-4" /></button>
            </form>

            <p className="mt-3 text-center text-[10px] leading-relaxed text-violet-300">
              {hi ? "Mic sirf tap karne par chalta hai. Koi recording save nahi hoti."
                  : "Mic runs only when you tap it. No recording is stored."}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
