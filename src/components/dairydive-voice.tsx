"use client";
// Sarathi — DairyHub multiverse assistant (DairyDive voice merged). Bolkar app control karo:
// sections kholo, search, SNF calculation, jobs, language switch.
// Mic sirf tap par chalta hai; koi recording store nahi hoti.
import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MessageCircle, Mic, MicOff, Send, X } from "lucide-react";
import dynamic from "next/dynamic";
const SarathiChatWidget = dynamic(() => import("./sarathi-chat-widget").then(m => ({ default: m.SarathiChatWidget })), { ssr: false });
import { useLanguage } from "@/context/language-context";
import { TOPIC_SLUGS } from "@/lib/topic-slugs";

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




// Sarathi voice profile: user ke bheje hue sample jaisi energetic male awaaz ke
// sabse kareeb wala device voice chuno. Browser TTS asli voice clone nahi hota —
// ye sirf best-match male voice + clear pronunciation + energetic rate/pitch hai.
const SARATHI_MALE_VOICES = [
  "hemant", "madhur", "rishi", "prabhat", "ravi", "kabir", "arjun", "aditya",
  "rohan", "kunal", "manav", "male", "man ", "david", "daniel", "george",
  "ryan", "guy", "christopher", "eric", "andrew", "brian",
];
const SARATHI_FEMALE_VOICES = [
  "kalpana", "lekha", "veena", "heera", "neerja", "priya", "ananya", "swara",
  "zira", "samantha", "karen", "moira", "fiona", "female", "woman",
];

function pickSarathiVoice(voices: SpeechSynthesisVoice[], style: Style) {
  if (!voices.length) return undefined;
  const want = style === "en" ? "en-in" : "hi-in";
  const score = (v: SpeechSynthesisVoice) => {
    const name = (v.name || "").toLowerCase();
    const lang = (v.lang || "").toLowerCase().replace("_", "-");
    let n = 0;
    if (lang === want) n += 100;
    else if (lang.startsWith(style === "en" ? "en" : "hi")) n += 60;
    else return -1000;
    if (SARATHI_MALE_VOICES.some((m) => name.includes(m))) n += 45;
    if (SARATHI_FEMALE_VOICES.some((f) => name.includes(f))) n -= 45;
    // Crystal-clear quality signals
    if (/natural|neural|premium|enhanced|wavenet|online/.test(name)) n += 25;
    if (/google|microsoft|apple|siri/.test(name)) n += 12;
    if (/compact|espeak|festival|robot/.test(name)) n -= 30;
    if (v.localService) n += 4;
    if (v.default) n += 2;
    return n;
  };
  return [...voices].sort((a, b) => score(b) - score(a)).find((v) => score(v) > 0);
}

// Sirf boli hui awaaz ke liye pronunciation saaf karo — screen par dikhne wala
// text bilkul waisa hi rehta hai. Technical shabd phonetic, abbreviations
// akshar-akshar, units poore shabd me, taaki har word crystal clear sune.
function sarathiSpokenText(text: string, style: Style) {
  const hi = style !== "en";
  let t = ` ${text} `;
  const swap: Array<[RegExp, string]> = [
    [/\bDairyHub\b/gi, "Dairy Hub"],
    [/\bSarathi\b/gi, hi ? "Saarathi" : "Sarathi"],
    [/\bSNF\b/g, hi ? "es en ef" : "S N F"],
    [/\bCLR\b/g, hi ? "see el aar" : "C L R"],
    [/\bTS\b/g, hi ? "tee es" : "T S"],
    [/\bSMP\b/g, hi ? "es em pee" : "S M P"],
    [/\bFSSAI\b/g, hi ? "ef es es ae ee" : "F S S A I"],
    [/\bHACCP\b/g, hi ? "haasip" : "H A C C P"],
    [/\bCIP\b/g, hi ? "see ae pee" : "C I P"],
    [/\bETP\b/g, hi ? "ee tee pee" : "E T P"],
    [/\bBOD\b/g, hi ? "bee o dee" : "B O D"],
    [/\bCOD\b/g, hi ? "see o dee" : "C O D"],
    [/\bTSS\b/g, hi ? "tee es es" : "T S S"],
    [/\bHTST\b/g, hi ? "aich tee es tee" : "H T S T"],
    [/\bUHT\b/g, hi ? "yoo aich tee" : "U H T"],
    [/\bpH\b/g, hi ? "pee aich" : "p H"],
    [/\bstandardization\b/gi, hi ? "standar-dai-zeshan" : "standardization"],
    [/\bstandardisation\b/gi, hi ? "standar-dai-zeshan" : "standardisation"],
    [/\bpasteurization\b/gi, hi ? "paas-cher-aaee-zeshan" : "pasteurization"],
    [/\bpasteurisation\b/gi, hi ? "paas-cher-aaee-zeshan" : "pasteurisation"],
    [/\bhomogenization\b/gi, hi ? "ho-mo-je-naai-zeshan" : "homogenization"],
    [/\bmicrobiology\b/gi, hi ? "maai-kro-baaee-o-lo-jee" : "microbiology"],
    [/\badulteration\b/gi, hi ? "a-dal-te-re-shan" : "adulteration"],
    [/\blactometer\b/gi, hi ? "laik-to-mee-tar" : "lactometer"],
    [/\bcasein\b/gi, hi ? "ke-seen" : "casein"],
    [/\bwhey\b/gi, hi ? "ve" : "whey"],
    [/\bpearson\b/gi, hi ? "peerson" : "Pearson"],
    [/%/g, hi ? " pratishat " : " percent "],
    [/°\s*C\b/g, hi ? " degree celsius " : " degrees Celsius "],
    [/\bmg\/L\b/gi, hi ? "milli-gram per litre" : "milligrams per litre"],
    [/\bkg\b/gi, hi ? "kilo-gram" : "kilograms"],
    [/\bmL\b/g, hi ? "milli-litre" : "millilitres"],
    [/\bL\b/g, hi ? "litre" : "litres"],
    [/[•·|]/g, ", "],
    [/\s+/g, " "],
  ];
  for (const [re, rep] of swap) t = t.replace(re, rep);
  return t.trim();
}


// Haryanvi style: Hinglish select hone par Sarathi Haryanvi boli me jawab deta
// hai — "bhai", "ar", "se", "konya", "ke", "manne", "tanne" wala desi andaaz,
// technical shabd aur number bilkul waise hi rehte hain.
function toHaryanvi(text: string): string {
  let t = text;
  const swaps: Array<[RegExp, string]> = [
    [/\bNamaste\b/g, "Ram Ram"],
    [/\bdost\b/gi, "bhai"],
    [/\bDost\b/g, "Bhai"],
    [/\baur\b/gi, "ar"],
    [/\bhai\b/gi, "se"],
    [/\bhain\b/gi, "se"],
    [/\bhoon\b/gi, "su"],
    [/\bnahi\b/gi, "konya"],
    [/\bkya\b/gi, "ke"],
    [/\bkaise\b/gi, "kis tarah"],
    [/\bkyun\b/gi, "kyu"],
    [/\bmujhe\b/gi, "manne"],
    [/\btumhe\b/gi, "tanne"],
    [/\btumhara\b/gi, "tera"],
    [/\btumhari\b/gi, "teri"],
    [/\btum\b/gi, "tu"],
    [/\baapka\b/gi, "tera"],
    [/\baapki\b/gi, "teri"],
    [/\baap\b/gi, "tu"],
    [/\bkar raha\b/gi, "kar rya"],
    [/\bkar rahi\b/gi, "kar ryi"],
    [/\bkhol raha\b/gi, "khol rya"],
    [/\bho gaya\b/gi, "ho gya"],
    [/\bho gayi\b/gi, "ho gyi"],
    [/\bkar diya\b/gi, "kar diya se"],
    [/\bkhol diya\b/gi, "khol diya se"],
    [/\bkar do\b/gi, "kar de"],
    [/\bbolo\b/gi, "bol"],
    [/\bbatao\b/gi, "bata"],
    [/\bbata do\b/gi, "bata de"],
    [/\bchahiye\b/gi, "chahiye se"],
    [/\bmein\b/gi, "me"],
    [/\bwala\b/gi, "aala"],
    [/\bwali\b/gi, "aali"],
    [/\bchalte hain\b/gi, "chale se"],
    [/\bkar sakta\b/gi, "kar saku"],
    [/\bde sakta\b/gi, "de saku"],
    [/\bdeta hoon\b/gi, "deta su"],
    [/\bkarta hoon\b/gi, "karta su"],
    [/\blagbhag\b/gi, "lagbhag"],
  ];
  for (const [re, rep] of swaps) t = t.replace(re, rep);
  return t;
}

export function SarathiOrb() {
  const router = useRouter();
  const pathname = usePathname();
  const { language: appLanguage, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  // Mobile QA: track visualViewport so the panel always fits the visible
  // screen (keyboard open = smaller height, input stays above keyboard).
  useEffect(() => {
    if (!open) return;
    const vv = window.visualViewport;
    const apply = () => {
      const h = vv ? vv.height : window.innerHeight;
      document.documentElement.style.setProperty("--app-vh", `${h}px`);
      document.documentElement.style.setProperty("--app-vtop", `${vv ? vv.offsetTop : 0}px`);
    };
    apply();
    vv?.addEventListener("resize", apply);
    vv?.addEventListener("scroll", apply);
    window.addEventListener("resize", apply);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      vv?.removeEventListener("resize", apply);
      vv?.removeEventListener("scroll", apply);
      window.removeEventListener("resize", apply);
      document.body.style.overflow = prevOverflow;
      document.documentElement.style.removeProperty("--app-vh");
      document.documentElement.style.removeProperty("--app-vtop");
    };
  }, [open]);
  const [mode, setMode] = useState<"voice" | "chat">("voice");
  const [wakeOn, setWakeOn] = useState(false);
  const [waking, setWaking] = useState(false);
  const wakeRef = useRef<any>(null);
  const wakeOnRef = useRef(false);
  useEffect(() => { const v = localStorage.getItem("sarathi-wake") === "1"; setWakeOn(v); wakeOnRef.current = v; }, []);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const openRef = useRef(false);
  const modeRef = useRef<"voice" | "chat">("voice");
  const utterRef = useRef<any>(null);
  const resumeTimerRef = useRef<any>(null);
  const restartAfterSpeakRef = useRef(false);
  const startListeningRef = useRef<(() => void) | null>(null);
  useEffect(() => { openRef.current = open; }, [open]);
  useEffect(() => { modeRef.current = mode; }, [mode]);
  const [thinking, setThinking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [reply, setReply] = useState("");
  const [typed, setTyped] = useState("");
  const [supported, setSupported] = useState(true);
  const recRef = useRef<any>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const w = window as any;
    setSupported(!!(w.SpeechRecognition || w.webkitSpeechRecognition));
  }, []);

  const speak = useCallback((text: string, style: Style) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const rawClean = text.replace(/[*#_`>]/g, "").replace(/https?:\/\/\S+/g, "").trim().slice(0, 900);
    if (!rawClean) return;
    const clean = sarathiSpokenText(rawClean, style);
    // iPhone Safari: lambe utterance beech me ruk jaate hain — chhote chunks me bolo.
    // Comma par bhi todo taaki har hissa saaf, bina ghute hue sune.
    const chunks = (clean.match(/[^.!?।,;:]+[.!?।,;:]?/g) || [clean])
      .map((c) => c.trim()).filter(Boolean)
      .flatMap((c) => c.length <= 120 ? [c] : (c.match(/.{1,110}(\s|$)/g) || [c]).map((x) => x.trim()).filter(Boolean));
    const v = pickSarathiVoice(synth.getVoices(), style);
    setSpeaking(true);
    let idx = 0;
    const speakNext = () => {
      if (idx >= chunks.length) {
        setSpeaking(false);
        if (resumeTimerRef.current) { clearInterval(resumeTimerRef.current); resumeTimerRef.current = null; }
        if (restartAfterSpeakRef.current && openRef.current && modeRef.current === "voice") {
          restartAfterSpeakRef.current = false;
          setTimeout(() => { if (openRef.current) startListeningRef.current?.(); }, 350);
        }
        return;
      }
      const u = new SpeechSynthesisUtterance(chunks[idx++]);
      u.lang = style === "en" ? "en-IN" : "hi-IN";
      if (v) u.voice = v;
      // Energetic + crystal clear: halka tez, male-gahra pitch, poori volume.
      u.rate = style === "en" ? 1.04 : 1.05;
      u.pitch = 0.92;
      u.volume = 1;
      u.onend = speakNext;
      u.onerror = speakNext;
      utterRef.current = u; // iOS GC bug: ref rakho warna awaaz beech me band
      synth.speak(u);
    };
    speakNext();
    // iOS paused-state heartbeat
    if (resumeTimerRef.current) clearInterval(resumeTimerRef.current);
    resumeTimerRef.current = setInterval(() => {
      if (!synth.speaking && !synth.pending) { clearInterval(resumeTimerRef.current); resumeTimerRef.current = null; return; }
      if (synth.paused) synth.resume();
    }, 1000);
  }, []);

  // iPhone TTS unlock: user tap ke andar hi silent utterance + resume,
  // taaki baad me async reply bhi bol sake.
  const unlockSpeech = useCallback(() => {
    try {
      const synth = window.speechSynthesis;
      if (!synth) return;
      synth.resume();
      const u = new SpeechSynthesisUtterance(" ");
      u.volume = 0;
      utterRef.current = u;
      synth.speak(u);
      synth.getVoices();
    } catch { /* noop */ }
  }, []);
  useEffect(() => {
    const load = () => window.speechSynthesis?.getVoices();
    load();
    window.speechSynthesis?.addEventListener?.("voiceschanged", load);
    return () => window.speechSynthesis?.removeEventListener?.("voiceschanged", load);
  }, []);

  const say = useCallback((en: string, hiText: string, style: Style, haryanvi?: string) => {
    const text = style === "en" ? en : style === "haryanvi" ? (haryanvi || toHaryanvi(hiText)) : hiText;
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
    const t = text.toLowerCase()
      .replace(/खोलो|खोल/g, "khol").replace(/दिखाओ|दिखा/g, "dikha")
      .replace(/नौकरी/g, "naukri").replace(/मिलावट/g, "milawat")
      .replace(/माइक्रोबायोलॉजी/g, "microbiology").replace(/सारथी/g, "sarathi")
      .replace(/हिंदी|हिन्दी/g, "hindi").replace(/अंग्रेज़ी|अंग्रेजी/g, "english")
      .replace(/करो|कर दो/g, "karo").replace(/बंद/g, "band");
    const style: Style = appLanguage === "hi" ? "haryanvi" : "en";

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
      setLanguage("hi"); say("Done. Language is now Hinglish.", "Ho gaya, language Hinglish kar di.", "haryanvi", "Ho gya bhai, ib main Haryanvi me bolunga."); return;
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
    if (best && wantsOpen) { if (best.id === "sarathi-bot") { setMode("chat"); say("Sarathi chat open.", "Sarathi chat khol di.", style); return; } openSection(best.id, best.name, best.nameHi, style); return; }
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
        body: JSON.stringify({ question: text, language: style === "en" ? "English" : "Haryanvi", userName: "Dost", history: [] }),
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
  }, [dispatch, openSection, router, say, setLanguage, speak, appLanguage]);

  const startListening = useCallback(() => {
    const w = window as any;
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) { setSupported(false); setReply(appLanguage === "hi" ? "Bhai mic allow kar de, na to neeche type kar de." : "Allow microphone, or type below."); return; }
    // iPhone Safari: recognition user tap ke andar synchronously start hona chahiye.
    // Pehle async getUserMedia karne se gesture toot jaata tha aur mic react nahi karta tha.
    unlockSpeech();
    try { recRef.current?.abort?.(); } catch { /* noop */ }
    try { window.speechSynthesis?.cancel(); } catch { /* noop */ }
    setSpeaking(false);
    const rec = new SR();
    rec.lang = appLanguage === "hi" ? "hi-IN" : "en-IN";
    rec.interimResults = true;
    rec.continuous = false; // iOS Safari ke liye zaroori
    rec.maxAlternatives = 1;
    let gotFinal = false;
    let lastText = "";
    rec.onstart = () => setListening(true);
    rec.onaudiostart = () => setListening(true);
    rec.onspeechstart = () => setListening(true);
    rec.onresult = (e: any) => {
      let finalText = ""; let interim = "";
      for (const r of e.results) { if (r.isFinal) finalText += r[0].transcript; else interim += r[0].transcript; }
      lastText = (finalText || interim).trim();
      setTranscript(lastText); // bolte hi screen par react kare
      if (finalText && !gotFinal) {
        gotFinal = true; setListening(false);
        restartAfterSpeakRef.current = true;
        runCommand(finalText);
      }
    };
    rec.onerror = (e: any) => {
      setListening(false);
      if (e?.error === "not-allowed" || e?.error === "service-not-allowed") {
        setReply(appLanguage === "hi" ? "Bhai mic allow kar de." : "Allow microphone.");
      } else if (e?.error === "no-speech") {
        setReply(appLanguage === "hi" ? "Bhai phir te bol de." : "Say again.");
      }
    };
    rec.onend = () => {
      setListening(false);
      // iOS kabhi final flag nahi deta — interim text ko hi command maan lo
      if (!gotFinal && lastText) {
        gotFinal = true;
        restartAfterSpeakRef.current = true;
        runCommand(lastText);
      }
    };
    recRef.current = rec;
    setTranscript(""); setReply("");
    setListening(true);
    try { rec.start(); } catch { setListening(false); }
  }, [runCommand, appLanguage, unlockSpeech]);
  useEffect(() => { startListeningRef.current = startListening; }, [startListening]);

  const stopListening = () => { try { recRef.current?.stop(); } catch { /* noop */ } setListening(false); };

  const wakeUp = useCallback(() => {
    setWaking(true); setMode("voice"); setOpen(true);
    try { wakeRef.current?.stop(); } catch { /* noop */ }
    startListening(); setTimeout(() => setWaking(false), 700);
  }, [startListening]);

  // Wake word: sirf user enable kare tab, panel band ho tab sunta hai. Browser me background always-on possible nahi — page open rehna chahiye.
  useEffect(() => {
    wakeOnRef.current = wakeOn;
    if (!wakeOn || open) { try { wakeRef.current?.stop(); } catch { /* noop */ } return; }
    const w = window as any; const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) return;
    let alive = true;
    const rec = new SR(); rec.lang = "hi-IN"; rec.continuous = true; rec.interimResults = true;
    rec.onresult = (e: any) => {
      const text = Array.from(e.results).map((r: any) => r[0].transcript).join(" ").toLowerCase();
      if (/(sarathi|saarthi|सारथी)/.test(text)) { alive = false; wakeUp(); }
    };
    rec.onerror = () => { /* restart onend me */ };
    rec.onend = () => { if (alive && wakeOnRef.current) { try { rec.start(); } catch { /* noop */ } } };
    wakeRef.current = rec;
    try { rec.start(); } catch { /* noop */ }
    return () => { alive = false; try { rec.stop(); } catch { /* noop */ } };
  }, [wakeOn, open, wakeUp]);


  // --- Sarathi ball physics: drag kahin bhi, throw par gravity + bounce, tap = open ---
  const ORB = 64, LABEL = 0;
  const [pos, setPos] = useState<{x:number;y:number}|null>(null);
  const posRef = useRef<{x:number;y:number}|null>(null);
  const velRef = useRef({x:0,y:0});
  const rafRef = useRef<number>(0);
  const dragRef = useRef<{dx:number;dy:number;sx:number;sy:number;t:number;moved:boolean;hist:Array<{x:number;y:number;t:number}>}|null>(null);
  const lastTapRef = useRef(0);
  const bounds = () => ({ maxX: Math.max(0, window.innerWidth - ORB - 8), maxY: Math.max(0, window.innerHeight - ORB - LABEL - 84) });
  const applyPos = (x:number,y:number) => { const b=bounds(); const nx=Math.min(Math.max(4,x),b.maxX), ny=Math.min(Math.max(4,y),b.maxY); posRef.current={x:nx,y:ny}; setPos({x:nx,y:ny}); };
  const savePos = () => { if (posRef.current) try{localStorage.setItem("sarathi-orb-pos",JSON.stringify(posRef.current));}catch{} };
  useEffect(() => { try{ const raw=localStorage.getItem("sarathi-orb-pos"); if(raw){const v=JSON.parse(raw); if(typeof v?.x==="number") applyPos(v.x,v.y);} }catch{}
    const onResize=()=>{ if(posRef.current) applyPos(posRef.current.x,posRef.current.y); };
    window.addEventListener("resize",onResize); return ()=>window.removeEventListener("resize",onResize); }, []);
  const settle = () => { cancelAnimationFrame(rafRef.current); let last=performance.now();
    const step=(now:number)=>{ const dt=Math.min(32,now-last)/16.7; last=now; const cur=posRef.current; if(!cur) return;
      const v=velRef.current; v.y+=0.55*dt; v.x*=Math.pow(0.992,dt); v.y*=Math.pow(0.999,dt);
      let nx=cur.x+v.x*dt, ny=cur.y+v.y*dt; const b=bounds();
      if(nx<4){nx=4;v.x=Math.abs(v.x)*0.72;} if(nx>b.maxX){nx=b.maxX;v.x=-Math.abs(v.x)*0.72;}
      if(ny<4){ny=4;v.y=Math.abs(v.y)*0.72;}
      if(ny>=b.maxY){ ny=b.maxY; if(Math.abs(v.y)>2.2){v.y=-Math.abs(v.y)*0.62;} else {v.y=0; v.x*=Math.pow(0.86,dt);} }
      applyPos(nx,ny);
      if(ny>=b.maxY-0.5 && Math.abs(v.x)<0.15 && v.y===0){ savePos(); return; }
      rafRef.current=requestAnimationFrame(step); };
    rafRef.current=requestAnimationFrame(step); };
  const orbDown=(e:React.PointerEvent)=>{ cancelAnimationFrame(rafRef.current);
    const cur=posRef.current ?? {x:16,y:window.innerHeight-ORB-LABEL-96};
    if(!posRef.current) applyPos(cur.x,cur.y);
    dragRef.current={dx:e.clientX-cur.x,dy:e.clientY-cur.y,sx:e.clientX,sy:e.clientY,t:Date.now(),moved:false,hist:[{x:e.clientX,y:e.clientY,t:Date.now()}]};
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId); };
  const orbMove=(e:React.PointerEvent)=>{ const d=dragRef.current; if(!d) return;
    if(Math.hypot(e.clientX-d.sx,e.clientY-d.sy)>7) d.moved=true;
    if(d.moved){ applyPos(e.clientX-d.dx,e.clientY-d.dy); d.hist.push({x:e.clientX,y:e.clientY,t:Date.now()}); d.hist=d.hist.filter(h=>Date.now()-h.t<110); } };
  const orbUp=()=>{ const d=dragRef.current; dragRef.current=null; if(!d) return;
    if(!d.moved){ const now=Date.now();
      if(now-lastTapRef.current<360){ lastTapRef.current=0; velRef.current={x:0,y:0}; posRef.current=null; setPos(null); try{localStorage.removeItem("sarathi-orb-pos");}catch{} return; }
      lastTapRef.current=now; setWaking(true); setMode("voice"); setOpen(true); openRef.current=true; startListening(); setTimeout(()=>setWaking(false),700); return; }
    const h=d.hist; if(h.length>1){ const a=h[0],b=h[h.length-1],dt=Math.max(16,b.t-a.t); velRef.current={x:(b.x-a.x)/dt*16.7,y:(b.y-a.y)/dt*16.7}; } else velRef.current={x:0,y:0};
    settle(); };


  const languageDropdown = (
    <select
      aria-label="Language"
      value={appLanguage}
      onChange={(e) => { setLanguage(e.target.value as "en" | "hi"); unlockSpeech(); }}
      className="shrink-0 cursor-pointer rounded-full bg-white/10 px-2.5 py-3 text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-white/60 [&>option]:text-slate-950"
    >
      <option value="en">English</option>
      <option value="hi">Hinglish</option>
    </select>
  );

  return (
    <>
      <button type="button" onPointerDown={orbDown} onPointerMove={orbMove} onPointerUp={orbUp} onPointerCancel={orbUp} style={pos?{left:pos.x,top:pos.y,touchAction:"none"}:{touchAction:"none"}} aria-label="Sarathi assistant"
        className={`fixed z-[110] flex cursor-grab select-none flex-col items-center gap-1 active:cursor-grabbing ${pos?"":"bottom-24 left-4"}`}>
        <span className={`relative flex h-16 w-16 items-center justify-center ${wakeOn ? "animate-pulse" : ""}`}>
          <span className="absolute inset-0 animate-[spin_9s_linear_infinite] rounded-full opacity-80" style={{background:"conic-gradient(from 0deg,#6366f1,#d946ef,#22d3ee,#f59e0b,#6366f1)"}} />
          <span className="absolute inset-[3px] animate-[spin_6s_linear_infinite_reverse] rounded-full opacity-70" style={{background:"conic-gradient(from 180deg,#22d3ee,#8b5cf6,#ec4899,#22d3ee)"}} />
          <span className="absolute inset-[7px] rounded-full bg-gradient-to-br from-indigo-950 via-violet-900 to-fuchsia-950 shadow-2xl shadow-violet-500/50" />
          <span className="absolute h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_4px_rgba(103,232,249,.8)]" style={{top:"14px",left:"18px"}} />
          <span className="absolute h-1.5 w-1.5 rounded-full bg-fuchsia-300 shadow-[0_0_10px_3px_rgba(240,171,252,.8)]" style={{bottom:"16px",right:"15px"}} />
          <img src="/user-avatar.jpg" alt="Sarathi" draggable={false} className="absolute inset-[9px] h-[46px] w-[46px] rounded-full object-cover ring-2 ring-white/70" /><span className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-fuchsia-500 shadow-lg ring-2 ring-white"><Mic className="h-3.5 w-3.5 text-white" /></span>
        </span>
        
      </button>

      {open && (
        <div className="app-fullscreen-overlay fixed inset-0 z-[200] flex items-stretch justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label="Sarathi assistant">
          <style>{`@keyframes sarathi-pop{0%{transform:scale(.6);opacity:0}55%{transform:scale(1.06)}100%{transform:scale(1);opacity:1}}@keyframes sarathi-orb-pulse{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.07);opacity:1}}`}</style>
          <div style={waking ? {animation:"sarathi-pop .7s cubic-bezier(.2,1.4,.3,1)"} : undefined} className="app-fullscreen-panel flex h-full w-full max-w-full flex-col overflow-hidden bg-[#050510] px-5 pt-5 text-white shadow-2xl sm:h-auto sm:max-h-[92dvh] sm:max-w-md sm:rounded-3xl">
            <div className="flex shrink-0 items-center justify-between gap-2">
              <button type="button" aria-label={mode === "voice" ? "Sarathi chat" : "Voice"} onClick={() => setMode(mode === "voice" ? "chat" : "voice")}
                className="rounded-full bg-white/10 p-2 hover:bg-white/20">{mode === "voice" ? <MessageCircle className="h-4 w-4" /> : <Mic className="h-4 w-4" />}</button>
              <button type="button" aria-label="Close Sarathi" onClick={() => { stopListening(); window.speechSynthesis?.cancel(); setOpen(false); }}
                className="rounded-full bg-white/10 p-2 hover:bg-white/20"><X className="h-4 w-4" /></button>
            </div>
            {mode === "chat" ? (<><div className="mt-3 min-h-0 flex-1 overflow-hidden rounded-2xl bg-slate-50 text-slate-900"><SarathiChatWidget /></div><div className="flex shrink-0 justify-end pt-2" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>{languageDropdown}</div></>) : (<>
            <div className="flex min-h-0 flex-1 flex-col items-center overflow-y-auto pb-2 pt-2">
              <button type="button" onClick={listening ? stopListening : startListening}
                aria-label={listening ? "Stop listening" : "Start listening"}
                className="relative flex h-44 w-44 items-center justify-center rounded-full transition active:scale-95">
                <span aria-hidden className={`absolute inset-0 rounded-full border border-white/50 shadow-[0_0_45px_12px_rgba(139,92,246,.55),inset_0_0_35px_rgba(255,255,255,.25)] ${listening||thinking||waking||speaking ? "animate-[sarathi-orb-pulse_1.4s_ease-in-out_infinite]" : "animate-[sarathi-orb-pulse_3.2s_ease-in-out_infinite]"}`} />
                <span aria-hidden className="absolute inset-[10px] animate-[spin_11s_linear_infinite] rounded-full opacity-80" style={{background:"conic-gradient(from 20deg,transparent 0deg,rgba(255,255,255,.85) 45deg,transparent 95deg,rgba(96,165,250,.55) 170deg,transparent 235deg,rgba(217,70,239,.5) 305deg,transparent 360deg)",filter:"blur(1px)"}} />
                <span aria-hidden className="absolute inset-[34px] animate-[spin_7s_linear_infinite_reverse] rounded-[46%_54%_58%_42%/52%_44%_56%_48%] opacity-90" style={{background:"conic-gradient(from 0deg,#2563eb,#7c3aed,#e879f9,#22d3ee,#2563eb)",filter:"blur(7px)"}} />
                <span aria-hidden className="absolute inset-[52px] animate-[spin_5s_linear_infinite] rounded-[58%_42%_45%_55%/45%_58%_42%_55%] border-2 border-cyan-200/80 shadow-[0_0_25px_6px_rgba(34,211,238,.65)]" />
                <span aria-hidden className="absolute inset-[68px] rounded-full bg-[#0b0620]/85 shadow-[inset_0_0_22px_rgba(124,58,237,.9)]" />
                {listening ? <MicOff className="relative h-9 w-9 text-white drop-shadow-[0_0_10px_rgba(255,255,255,.9)]" /> : <Mic className="relative h-9 w-9 text-white drop-shadow-[0_0_10px_rgba(255,255,255,.9)]" />}
              </button>
              <p className="mt-3 min-h-5 text-sm font-semibold text-slate-100">
                {thinking ? "…" : ""}
              </p>
              {transcript && <p className="mt-1 max-w-full truncate text-sm text-slate-300">{transcript}</p>}
              {reply && <p className="mt-1 max-h-32 overflow-y-auto whitespace-pre-wrap text-center text-sm leading-relaxed">{reply}</p>}
            </div>
            <form className="mt-auto flex shrink-0 gap-2 pt-3" style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }} onSubmit={(e) => { e.preventDefault(); unlockSpeech(); if (typed.trim()) { restartAfterSpeakRef.current = false; runCommand(typed); setTyped(""); } }}>
              {languageDropdown}
              <input ref={inputRef} value={typed} onChange={(e) => setTyped(e.target.value)}
                placeholder="" aria-label="Type"
                className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/60" />
              <button type="submit" aria-label="Send command" className="rounded-full bg-white p-3 text-slate-950 hover:bg-slate-200"><Send className="h-4 w-4" /></button>
            </form>
            </>)}
          </div>
        </div>
      )}
    </>
  );
}

export const DairyDiveVoice = SarathiOrb;
