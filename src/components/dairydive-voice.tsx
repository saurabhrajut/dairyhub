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


function detectStyle(text: string): Style {
  const t = text.toLowerCase();
  if (/(ke kar|kardyo|dikhaiyo|bataiyo|mhare|thaare|kukar|ke haal|ram ram|bhai ke)/.test(t)) return "haryanvi";
  if (/[\u0900-\u097F]/.test(text) || /(khol|dikha|bata|nikaal|nikal|kar de|karo|chahiye|hai|mera|mujhe|naukri|milawat|doodh|pani)/.test(t)) return "hi";
  return "en";
}

export function SarathiOrb() {
  const router = useRouter();
  const pathname = usePathname();
  const { setLanguage } = useLanguage();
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
    const style = detectStyle(text);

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
  }, [dispatch, openSection, router, say, setLanguage, speak]);

  const startListening = useCallback(async () => {
    const w = window as any;
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) { setSupported(false); inputRef.current?.focus(); return; }
    // Mic permission pehle confirm karo (iPhone/Mac/Android sab par) — stream turant band
    try {
      if (navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((tr) => tr.stop());
      }
    } catch {
      setReply("Mic permission chahiye — browser settings me mic allow karo, ya neeche type karo.");
      inputRef.current?.focus();
      return;
    }
    try { recRef.current?.stop(); } catch { /* noop */ }
    window.speechSynthesis?.cancel();
    const rec = new SR();
    rec.lang = "hi-IN"; // Hinglish + English mix dono samajhta hai; reply language auto-detect
    rec.interimResults = true;
    rec.continuous = false; // iOS Safari ke liye zaroori
    rec.maxAlternatives = 1;
    let gotFinal = false;
    rec.onresult = (e: any) => {
      let finalText = ""; let interim = "";
      for (const r of e.results) { if (r.isFinal) finalText += r[0].transcript; else interim += r[0].transcript; }
      setTranscript(finalText || interim);
      if (finalText && !gotFinal) { gotFinal = true; setListening(false); runCommand(finalText); }
    };
    rec.onerror = (e: any) => {
      setListening(false);
      if (e?.error === "not-allowed" || e?.error === "service-not-allowed") {
        setReply("Mic permission chahiye — browser settings me mic allow karo, ya neeche type karo.");
        inputRef.current?.focus();
      } else if (e?.error === "no-speech") {
        setReply("Sunai nahi diya — mic dabakar phir bolo.");
      }
    };
    rec.onend = () => setListening(false);
    recRef.current = rec;
    setTranscript(""); setReply("");
    setListening(true);
    try { rec.start(); } catch { setListening(false); }
  }, [runCommand]);

  const stopListening = () => { try { recRef.current?.stop(); } catch { /* noop */ } setListening(false); };

  const wakeUp = useCallback(() => {
    setWaking(true); setMode("voice"); setOpen(true);
    try { wakeRef.current?.stop(); } catch { /* noop */ }
    setTimeout(() => { setWaking(false); startListening(); }, 900);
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

  const toggleWake = async () => {
    if (!wakeOn) {
      try { const st = await navigator.mediaDevices.getUserMedia({ audio: true }); st.getTracks().forEach(t => t.stop()); }
      catch { setReply("Mic permission chahiye — allow karo ya type karo."); return; }
    }
    const v = !wakeOn; setWakeOn(v); localStorage.setItem("sarathi-wake", v ? "1" : "0");
  };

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
      lastTapRef.current=now; setTimeout(()=>{ if(lastTapRef.current===now){ setWaking(true); setMode("voice"); setOpen(true); setTimeout(()=>setWaking(false),900);} },370); return; }
    const h=d.hist; if(h.length>1){ const a=h[0],b=h[h.length-1],dt=Math.max(16,b.t-a.t); velRef.current={x:(b.x-a.x)/dt*16.7,y:(b.y-a.y)/dt*16.7}; } else velRef.current={x:0,y:0};
    settle(); };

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
        <div className="app-fullscreen-overlay fixed inset-0 z-[200] flex items-stretch justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label="Sarathi assistant">
          <style>{`@keyframes sarathi-pop{0%{transform:scale(.6);opacity:0}55%{transform:scale(1.06)}100%{transform:scale(1);opacity:1}}@keyframes sarathi-wave{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}`}</style>
          <style>{`@keyframes sarathi-edge{0%{box-shadow:inset 0 0 0 3px rgba(99,102,241,.95),inset 0 0 42px 10px rgba(99,102,241,.75),inset 0 0 90px 22px rgba(217,70,239,.45)}33%{box-shadow:inset 0 0 0 3px rgba(34,211,238,.95),inset 0 0 42px 10px rgba(34,211,238,.7),inset 0 0 90px 22px rgba(99,102,241,.45)}66%{box-shadow:inset 0 0 0 3px rgba(245,158,11,.95),inset 0 0 42px 10px rgba(236,72,153,.7),inset 0 0 90px 22px rgba(34,211,238,.4)}100%{box-shadow:inset 0 0 0 3px rgba(99,102,241,.95),inset 0 0 42px 10px rgba(99,102,241,.75),inset 0 0 90px 22px rgba(217,70,239,.45)}}@keyframes sarathi-bottomwave{0%,100%{transform:translateY(18%) scaleY(.7);opacity:.55}50%{transform:translateY(0) scaleY(1.15);opacity:.95}}@media (prefers-reduced-motion:reduce){.sarathi-edgeglow,.sarathi-bottomwave{animation:none!important}}`}</style>
          <div aria-hidden className="sarathi-edgeglow pointer-events-none fixed inset-0 z-[205] rounded-[28px]" style={{animation:"sarathi-edge 2.6s linear infinite"}} />
          <div aria-hidden className="sarathi-bottomwave pointer-events-none fixed inset-x-0 bottom-0 z-[204] h-36" style={{background:"radial-gradient(60% 120% at 50% 115%,rgba(217,70,239,.75),rgba(99,102,241,.45) 45%,transparent 72%)",filter:"blur(6px)",animation:"sarathi-bottomwave 1.6s ease-in-out infinite"}} />
          <div style={waking ? {animation:"sarathi-pop .7s cubic-bezier(.2,1.4,.3,1)"} : undefined} className="app-fullscreen-panel flex w-full max-w-full flex-col sm:max-w-md overflow-y-auto bg-gradient-to-b from-indigo-950 via-violet-950 to-slate-950 p-5 text-white shadow-2xl sm:rounded-3xl">
            <div className="flex items-center justify-between">
              <button type="button" aria-label={mode === "voice" ? "Sarathi chat" : "Voice"} onClick={() => setMode(mode === "voice" ? "chat" : "voice")}
                className="rounded-full bg-white/10 p-2 hover:bg-white/20">{mode === "voice" ? <MessageCircle className="h-4 w-4" /> : <Mic className="h-4 w-4" />}</button>
              <button type="button" aria-label="Close Sarathi" onClick={() => { stopListening(); window.speechSynthesis?.cancel(); setOpen(false); }}
                className="rounded-full bg-white/10 p-2 hover:bg-white/20"><X className="h-4 w-4" /></button>
            </div>
            {mode === "chat" ? (<div className="mt-3 min-h-0 flex-1 overflow-hidden rounded-2xl bg-slate-50 text-slate-900"><SarathiChatWidget /></div>) : (<>
            <div className="flex flex-col items-center pb-2 pt-2">
              <button type="button" onClick={listening ? stopListening : startListening}
                aria-label={listening ? "Stop listening" : "Start listening"}
                className={`relative flex h-28 w-28 items-center justify-center rounded-full shadow-2xl transition active:scale-95 ${listening ? "bg-rose-500 shadow-rose-500/50" : "bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-violet-500/50"}`}>
                {listening && <span className="absolute inset-0 animate-ping rounded-full bg-rose-400/50" />}
                {listening ? <MicOff className="relative h-12 w-12" /> : <Mic className="relative h-12 w-12" />}
              </button>
              {(listening || waking) && (<div className="mt-4 flex h-8 items-center gap-1" aria-hidden>{[0,1,2,3,4,5,6,7,8].map(i => (<span key={i} className="w-1.5 rounded-full bg-gradient-to-t from-cyan-300 via-fuchsia-400 to-amber-300" style={{height:"28px",transformOrigin:"center",animation:`sarathi-wave .7s ease-in-out ${i*0.08}s infinite`}} />))}</div>)}
              <p className="mt-3 min-h-5 text-sm font-semibold text-violet-100">
                {listening ? "Sun raha hoon…" : thinking ? "…" : supported ? "" : "Type karo"}
              </p>
              {transcript && <p className="mt-1 max-w-full truncate text-sm text-violet-200">{transcript}</p>}
              {reply && <p className="mt-1 max-h-32 overflow-y-auto whitespace-pre-wrap text-center text-sm leading-relaxed">{reply}</p>}
            </div>
            <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (typed.trim()) { runCommand(typed); setTyped(""); } }}>
              <input ref={inputRef} value={typed} onChange={(e) => setTyped(e.target.value)}
                placeholder="Type karo…"
                className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-3 text-base text-white placeholder:text-violet-300 focus:outline-none focus:ring-2 focus:ring-fuchsia-400" />
              <button type="submit" aria-label="Send command" className="rounded-full bg-fuchsia-500 p-3 hover:bg-fuchsia-400"><Send className="h-4 w-4" /></button>
            </form>
            <button type="button" onClick={toggleWake} aria-pressed={wakeOn} className="mt-4 flex w-full items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-left text-sm font-semibold">
              <span>“Sarathi” bolo to khule</span>
              <span className={`relative h-6 w-11 shrink-0 rounded-full transition ${wakeOn ? "bg-fuchsia-500" : "bg-white/25"}`}><span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${wakeOn ? "left-[22px]" : "left-0.5"}`} /></span>
            </button>
            <p className="mt-2 text-center text-[11px] leading-relaxed text-violet-300">On karne par page open rehte hue mic sunega — battery zyada lagegi, kuch record/save nahi hota. Page band karne par band ho jayega.</p>
            </>)}
          </div>
        </div>
      )}
    </>
  );
}

export const DairyDiveVoice = SarathiOrb;
