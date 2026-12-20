"use client";

// ETP upgrade (2026-12-20): at-a-glance inlet vs outlet visual, labelled
// DAF + aeration/clarifier diagrams, BOD-removal stage chart, and two new
// practical topics — Operation & Troubleshooting and Design Calculations
// (worked example). Every number is identical in English and Hinglish;
// only the explanation language changes with the global language toggle.

type Lang = "hi" | "en";

const L = {
  hi: {
    glanceTitle: "Ek Nazar Mein — Inlet (Ganda Paani) vs Outlet (Saaf Paani)",
    glanceCaption:
      "Left jar = ETP me aane wala doodh-jaisa safed, badboodar paani. Right jar = sahi chale ETP se nikalne wala saaf paani. Neeche ke number dono language me same hain — ye typical dairy range aur aam discharge limit hain, apne plant ki consent condition hi final limit hai.",
    inlet: "INLET — Raw Effluent",
    outlet: "OUTLET — Treated Effluent",
    milky: "Doodhiya safed, tel/grease upar",
    clear: "Saaf, bina badboo",
    chartTitle: "Har Stage me BOD Kitna Ghatta Hai?",
    chartCaption:
      "Range is guide ke treatment stages se li gayi hai. Asli removal inlet load, temperature aur operation par depend karta hai — isliye range di hai, ek fix number nahi.",
    stage: ["Preliminary\n(screen + DAF)", "Primary\n(settling + pH)", "Secondary\n(biological)", "Tertiary\n(polishing)"],
    stageNote: ["BOD −5–15%", "BOD −25–40%", "BOD 20–50 mg/L tak", "Reuse / discharge quality"],
    opTitle: "ETP Operation, Daily Check aur Troubleshooting",
    opIntro:
      "ETP banana aadha kaam hai, use roz sahi chalana asal kaam hai. Neeche operator ke liye daily check, lab test ki frequency, aam problems ke kaaran-upaay aur safety di hai. Number dono language me same hain.",
    dailyTitle: "Roz ka Operator Check (Daily Checklist)",
    checkHead: ["Check", "Sahi Range / Kaam", "Galat ho to pehla step"],
    checks: [
      ["Aeration tank DO", "2–4 mg/L", "Blower/diffuser check karo, load zyada ho to equalization se flow slow karo"],
      ["pH (equalization + aeration)", "6.5–8.5", "CIP ka acid/caustic shock dekho, dosing pump aur pH meter calibration check karo"],
      ["MLSS", "2000–4000 mg/L", "Zyada ho to WAS badhao, kam ho to WAS roko aur RAS badhao"],
      ["SV30 (30 min settling)", "Sludge shaant baithe, upar saaf paani", "Bulking/foaming wali table dekho"],
      ["SVI", "80–150 mL/g (typical)", "150 se upar = bulking ka signal, DO aur F:M check karo"],
      ["RAS return", "Influent flow ka 25–75%", "Clarifier me sludge blanket zyada uncha ho to RAS badhao"],
      ["DAF / grease trap", "Upar ki grease/scum roz nikle", "Scraper aur air saturator pressure check karo"],
      ["Screen + grit", "Roz saaf, kachra bin me", "Screen band ho to flow bypass hoga — turant saaf karo"],
    ],
    labTitle: "Lab Test — Kab, Kya (Typical Frequency)",
    labHead: ["Frequency", "Test", "Kyun"],
    lab: [
      ["Roz", "pH, DO, MLSS, SV30, temperature", "Biological process zinda aur stable hai ya nahi"],
      ["Hafta (weekly)", "BOD, COD, TSS, Oil & Grease (inlet + outlet)", "Removal efficiency aur consent limit se compare"],
      ["Mahina (monthly)", "Total Nitrogen, Total Phosphorus, TDS", "Nutrient removal aur reuse suitability"],
      ["Consent ke hisaab se", "PCB ko report wale saare parameter", "Legal compliance — consent hi final hai"],
    ],
    troubleTitle: "Aam Problems — Kaaran aur Upaay (Troubleshooting)",
    troubleHead: ["Problem dikhe to", "Aam kaaran", "Upaay"],
    trouble: [
      ["Bulking sludge (baithta nahi)", "Kam DO, zyada F:M, filamentous bacteria, nutrient kami", "DO 2–4 mg/L rakho, WAS se F:M ghatao, N:P ratio check karo"],
      ["Zyada foam (jhaag)", "FOG/grease zyada, Nocardia, detergent/CIP chemical", "DAF/grease removal sudharo, foam ko paani spray se todo, chemical entry roko"],
      ["Clarifier me sludge upar uthe", "Denitrification (N₂ gas sludge uthata hai), RAS kam", "RAS badhao, anoxic zone/time check karo, sludge blanket neeche rakho"],
      ["Khatti/septic badboo", "Equalization me paani ruka, anaerobic halat, H₂S", "Mixing chalao, dead zone saaf karo, load barabar bhejo"],
      ["pH achanak upar-neeche", "CIP acid/caustic seedha ETP me", "CIP first-rinse alag collect karo, equalization aur auto-dosing check karo"],
      ["Outlet BOD/COD zyada", "Overload, kam MLSS, kam DO, toxic shock", "Load ghatao, MLSS/DO sahi karo, shock ka source dhoondho"],
      ["Ammonia outlet me zyada", "Nitrification kamzor — kam SRT/DO, thanda mausam", "SRT badhao (WAS kam), DO 2–4 mg/L, alkalinity check karo"],
      ["Pin floc (chhote tukde outlet me)", "Zyada purana sludge, zyada aeration se floc toota", "WAS badha kar SRT ghatao, aeration balance karo"],
    ],
    safetyTitle: "Safety — Kabhi Compromise Nahi",
    safety: [
      "Band jagah (tank, pit, manhole) me bina gas test aur permission ke mat ghuso — H₂S jaanleva ho sakti hai.",
      "Acid/caustic dosing par gloves, goggles aur apron pehno; eye-wash aur shower kaam karta ho.",
      "Pump/blower maintenance se pehle lockout-tagout karo — machine achanak start na ho.",
      "Sludge aur chemical ke drum par label lagao; khaali chemical drum me paani/peene ki cheez kabhi nahi.",
    ],
    designTitle: "ETP Design Calculations — Worked Example ke Saath",
    designIntro:
      "Neeche ek medium dairy ka poora hisaab step-by-step diya hai taaki student/operator khud apne plant ka estimate nikaal sake. Ye seekhne ke liye worked example hai — asli design consent condition, jagah aur qualified designer se hi final hoga.",
    givenTitle: "Diya Gaya Data (Given)",
    given: [
      "Doodh processing = 1,00,000 litre/day",
      "Wastewater = 2.5 litre per litre doodh (range 1.5–5) → Flow Q = 250 m³/day",
      "Inlet BOD = 1500 mg/L, Outlet target BOD = 30 mg/L",
      "MLSS = 3000 mg/L (range 2000–4000), F:M = 0.5 kg BOD/kg MLSS/day (range 0.2–0.6)",
    ],
    stepsTitle: "Step-by-Step Hisaab",
    stepsHead: ["Step", "Formula", "Hisaab aur Jawaab"],
    steps: [
      ["1. BOD load", "Load (kg/day) = Q (m³/day) × BOD (mg/L) ÷ 1000", "250 × 1500 ÷ 1000 = 375 kg BOD/day"],
      ["2. Equalization tank", "Volume = Q × HRT ÷ 24 (HRT 8 ghante, range 6–12)", "250 × 8 ÷ 24 = 83.3 m³"],
      ["3. Aeration tank", "Biomass = BOD load ÷ F:M; Volume = Biomass ÷ MLSS", "375 ÷ 0.5 = 750 kg MLSS; 750 ÷ 3 kg/m³ = 250 m³ (HRT = 24 ghante)"],
      ["4. Oxygen ki zaroorat", "O₂ ≈ 1.2 kg per kg BOD removed", "BOD removed = 250 × (1500 − 30) ÷ 1000 = 367.5 kg/day → O₂ ≈ 441 kg/day"],
      ["5. Extra sludge (WAS)", "Sludge ≈ 0.5 kg dry solids per kg BOD removed", "0.5 × 367.5 ≈ 184 kg dry solids/day"],
      ["6. Clarifier size", "Area = Q ÷ Surface Overflow Rate (20 m³/m²/day liya)", "250 ÷ 20 = 12.5 m² → gol tank ka diameter ≈ 4.0 m"],
      ["7. Removal efficiency", "Efficiency % = (Inlet − Outlet) ÷ Inlet × 100", "(1500 − 30) ÷ 1500 × 100 = 98.0% BOD removal chahiye"],
    ],
    designNote:
      "Dhyaan do: F:M, MLSS, HRT aur SOR ki range badalte hi tank size badal jata hai. Isi liye ek hi size har dairy par fit nahi hota — pehle apna asal flow aur BOD naapo, phir hisaab lagao. Biogas/UASB, MBR aur ZLD jaise option bade ya high-strength plant ke liye alag se design hote hain.",
    dafTitle: "DAF (Dissolved Air Flotation) — Andar se Kaisa Dikhta Hai",
    dafCaption:
      "Hawa ke chhote bubble (10–100 micron) tel/grease ki boondon se chipak kar unhe upar le aate hain, jahan scraper grease ko hata deta hai. DAF se FOG removal aam taur par 70–95% hota hai.",
    aeroTitle: "Aeration Tank + Clarifier — Activated Sludge ka Dil",
    aeroCaption:
      "Aeration tank me hawa aur bacteria BOD khaate hain. Clarifier me sludge baithta hai — kuch sludge RAS bankar wapas jaata hai taaki bacteria bane rahein, extra sludge WAS bankar bahar nikalta hai.",
    sludgeTitle: "Sludge Line — Bacha Hua Sludge Kahan Jaata Hai",
    sludgeCaption:
      "Sludge ko phenka nahi jaata — ghada (thickening) karke, paani nikaal (dewatering) kar, sukha kar surakshit tareeke se istemal/dispose kiya jaata hai, consent ke hisaab se.",
    sludgeSteps: ["WAS sludge", "Thickener", "Dewatering\n(filter press)", "Drying bed", "Compost / safe disposal"],
  },
  en: {
    glanceTitle: "At a Glance — Inlet (Raw) vs Outlet (Treated)",
    glanceCaption:
      "Left jar = milky, foul raw effluent entering the ETP. Right jar = clear water leaving a well-run ETP. The numbers below are identical in both languages — typical dairy ranges and common discharge limits; your plant's consent condition is the final limit.",
    inlet: "INLET — Raw Effluent",
    outlet: "OUTLET — Treated Effluent",
    milky: "Milky white, fat/grease on top",
    clear: "Clear, no foul smell",
    chartTitle: "How Much BOD Does Each Stage Remove?",
    chartCaption:
      "Ranges are taken from the treatment stages in this guide. Actual removal depends on inlet load, temperature and operation — hence a range, not one fixed number.",
    stage: ["Preliminary\n(screen + DAF)", "Primary\n(settling + pH)", "Secondary\n(biological)", "Tertiary\n(polishing)"],
    stageNote: ["BOD −5–15%", "BOD −25–40%", "BOD down to 20–50 mg/L", "Reuse / discharge quality"],
    opTitle: "ETP Operation, Daily Checks & Troubleshooting",
    opIntro:
      "Building an ETP is half the job; running it correctly every day is the real job. Below are the operator's daily checks, lab-test frequency, common problems with causes and fixes, and safety. Numbers are identical in both languages.",
    dailyTitle: "Daily Operator Checklist",
    checkHead: ["Check", "Healthy range / task", "First step if wrong"],
    checks: [
      ["Aeration tank DO", "2–4 mg/L", "Check blower/diffusers; if overloaded, slow the flow from equalization"],
      ["pH (equalization + aeration)", "6.5–8.5", "Look for CIP acid/caustic shock; check dosing pump and pH-meter calibration"],
      ["MLSS", "2000–4000 mg/L", "Too high: increase WAS. Too low: stop WAS and raise RAS"],
      ["SV30 (30-min settling)", "Sludge settles calmly, clear water on top", "See the bulking/foaming table below"],
      ["SVI", "80–150 mL/g (typical)", "Above 150 = bulking signal; check DO and F:M"],
      ["RAS return", "25–75% of influent flow", "If the clarifier sludge blanket is too high, increase RAS"],
      ["DAF / grease trap", "Grease/scum removed daily", "Check scraper and air-saturator pressure"],
      ["Screen + grit", "Cleaned daily, screenings to bin", "A blocked screen causes bypass — clean immediately"],
    ],
    labTitle: "Lab Tests — When and What (Typical Frequency)",
    labHead: ["Frequency", "Tests", "Why"],
    lab: [
      ["Daily", "pH, DO, MLSS, SV30, temperature", "Is the biological process alive and stable?"],
      ["Weekly", "BOD, COD, TSS, Oil & Grease (inlet + outlet)", "Removal efficiency vs consent limits"],
      ["Monthly", "Total Nitrogen, Total Phosphorus, TDS", "Nutrient removal and reuse suitability"],
      ["As per consent", "All parameters reportable to the PCB", "Legal compliance — the consent is final"],
    ],
    troubleTitle: "Common Problems — Causes and Fixes (Troubleshooting)",
    troubleHead: ["Problem seen", "Common cause", "Fix"],
    trouble: [
      ["Bulking sludge (will not settle)", "Low DO, high F:M, filamentous bacteria, nutrient shortage", "Hold DO at 2–4 mg/L, lower F:M via WAS, check N:P ratio"],
      ["Excess foam", "High FOG/grease, Nocardia, detergent/CIP chemicals", "Improve DAF/grease removal, break foam with water spray, stop chemical entry"],
      ["Sludge rising in clarifier", "Denitrification (N₂ gas lifts sludge), low RAS", "Increase RAS, check anoxic zone/time, keep sludge blanket low"],
      ["Sour/septic smell", "Effluent stagnating in equalization, anaerobic conditions, H₂S", "Run mixing, clean dead zones, feed load evenly"],
      ["Sudden pH swings", "CIP acid/caustic entering the ETP directly", "Collect CIP first-rinse separately; check equalization and auto-dosing"],
      ["High outlet BOD/COD", "Overload, low MLSS, low DO, toxic shock", "Reduce load, correct MLSS/DO, find the shock source"],
      ["High outlet ammonia", "Weak nitrification — low SRT/DO, cold weather", "Raise SRT (less WAS), DO 2–4 mg/L, check alkalinity"],
      ["Pin floc in outlet", "Over-aged sludge, floc broken by excess aeration", "Increase WAS to cut SRT, balance aeration"],
    ],
    safetyTitle: "Safety — Never Compromise",
    safety: [
      "Never enter a confined space (tank, pit, manhole) without gas testing and permission — H₂S can be fatal.",
      "Wear gloves, goggles and apron for acid/caustic dosing; keep eye-wash and shower working.",
      "Lock out and tag out pumps/blowers before maintenance — no surprise starts.",
      "Label sludge and chemical drums; never store drinking water or food in empty chemical drums.",
    ],
    designTitle: "ETP Design Calculations — With a Worked Example",
    designIntro:
      "A complete step-by-step calculation for a medium dairy, so a student/operator can estimate their own plant. This is a learning worked example — a real design is finalised only with consent conditions, site data and a qualified designer.",
    givenTitle: "Given Data",
    given: [
      "Milk processing = 1,00,000 litres/day",
      "Wastewater = 2.5 litres per litre of milk (range 1.5–5) → Flow Q = 250 m³/day",
      "Inlet BOD = 1500 mg/L, outlet target BOD = 30 mg/L",
      "MLSS = 3000 mg/L (range 2000–4000), F:M = 0.5 kg BOD/kg MLSS/day (range 0.2–0.6)",
    ],
    stepsTitle: "Step-by-Step Calculation",
    stepsHead: ["Step", "Formula", "Calculation and answer"],
    steps: [
      ["1. BOD load", "Load (kg/day) = Q (m³/day) × BOD (mg/L) ÷ 1000", "250 × 1500 ÷ 1000 = 375 kg BOD/day"],
      ["2. Equalization tank", "Volume = Q × HRT ÷ 24 (HRT 8 hours, range 6–12)", "250 × 8 ÷ 24 = 83.3 m³"],
      ["3. Aeration tank", "Biomass = BOD load ÷ F:M; Volume = Biomass ÷ MLSS", "375 ÷ 0.5 = 750 kg MLSS; 750 ÷ 3 kg/m³ = 250 m³ (HRT = 24 hours)"],
      ["4. Oxygen requirement", "O₂ ≈ 1.2 kg per kg BOD removed", "BOD removed = 250 × (1500 − 30) ÷ 1000 = 367.5 kg/day → O₂ ≈ 441 kg/day"],
      ["5. Excess sludge (WAS)", "Sludge ≈ 0.5 kg dry solids per kg BOD removed", "0.5 × 367.5 ≈ 184 kg dry solids/day"],
      ["6. Clarifier size", "Area = Q ÷ Surface Overflow Rate (20 m³/m²/day taken)", "250 ÷ 20 = 12.5 m² → circular tank diameter ≈ 4.0 m"],
      ["7. Removal efficiency", "Efficiency % = (Inlet − Outlet) ÷ Inlet × 100", "(1500 − 30) ÷ 1500 × 100 = 98.0% BOD removal needed"],
    ],
    designNote:
      "Note: change F:M, MLSS, HRT or SOR within their ranges and the tank sizes change — one size does not fit every dairy. Measure your actual flow and BOD first, then calculate. Biogas/UASB, MBR and ZLD options are designed separately for large or high-strength plants.",
    dafTitle: "DAF (Dissolved Air Flotation) — Inside View",
    dafCaption:
      "Tiny air bubbles (10–100 microns) attach to fat/grease droplets and float them up, where a scraper removes the grease. DAF typically removes 70–95% of FOG.",
    aeroTitle: "Aeration Tank + Clarifier — Heart of Activated Sludge",
    aeroCaption:
      "In the aeration tank, air and bacteria consume BOD. In the clarifier sludge settles — part returns as RAS to keep the bacteria population, excess leaves as WAS.",
    sludgeTitle: "Sludge Line — Where the Leftover Sludge Goes",
    sludgeCaption:
      "Sludge is not thrown away raw — it is thickened, dewatered, dried and then used/disposed safely as per consent conditions.",
    sludgeSteps: ["WAS sludge", "Thickener", "Dewatering\n(filter press)", "Drying bed", "Compost / safe disposal"],
  },
} as const;

function Frame({ title, caption, children }: { title: string; caption: string; children: React.ReactNode }) {
  return (
    <figure className="my-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      <figcaption className="mb-2 text-sm font-bold text-slate-800">{title}</figcaption>
      <div className="overflow-x-auto">
        <div className="min-w-[320px]">{children}</div>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-500">{caption}</p>
    </figure>
  );
}

const lbl = { fontSize: 11, fill: "#334155" } as const;
const sml = { fontSize: 9.5, fill: "#64748b" } as const;
const bold = { fontSize: 11, fill: "#1e293b", fontWeight: 700 } as const;

// Inlet vs outlet jars + key numbers (identical in both languages)
const GLANCE_ROWS: [string, string, string][] = [
  ["BOD", "500–5000 mg/L", "≤30 mg/L"],
  ["COD", "1000–8000 mg/L", "≤250 mg/L"],
  ["TSS", "100–5000 mg/L", "≤100 mg/L"],
  ["Oil & Grease (FOG)", "50–3000 mg/L", "≤10 mg/L"],
  ["pH", "4–11", "6.5–8.5"],
];

export function EtpAtAGlance({ lang }: { lang: Lang }) {
  const t = L[lang];
  const jar = (x: number, fill: string, top: string, title: string, sub: string) => (
    <g>
      <rect x={x} y={30} width={90} height={130} rx={10} fill="#f8fafc" stroke="#94a3b8" strokeWidth={2} />
      <rect x={x + 5} y={55} width={80} height={100} rx={7} fill={fill} />
      <rect x={x + 5} y={55} width={80} height={14} rx={7} fill={top} />
      <text x={x + 45} y={20} textAnchor="middle" style={bold}>{title}</text>
      <text x={x + 45} y={178} textAnchor="middle" style={sml}>{sub}</text>
    </g>
  );
  // BOD stage-removal bars (midpoint of the guide's ranges, labelled as ranges)
  const bars = [10, 32, 92, 98];
  return (
    <div>
      <Frame title={t.glanceTitle} caption={t.glanceCaption}>
        <svg viewBox="0 0 560 195" className="h-auto w-full max-w-[640px]" role="img" aria-label="ETP inlet vs outlet jars">
          {jar(30, "#e7e5e4", "#f59e0b", t.inlet, t.milky)}
          <path d="M140 95 L205 95 M192 86 L206 95 L192 104" stroke="#059669" strokeWidth={3} fill="none" />
          <text x={172} y={82} textAnchor="middle" style={bold}>ETP</text>
          {jar(225, "#bae6fd", "#e0f2fe", t.outlet, t.clear)}
          {GLANCE_ROWS.map(([p, i, o], idx) => (
            <g key={p}>
              <text x={345} y={52 + idx * 26} style={bold}>{p}</text>
              <text x={345} y={65 + idx * 26} style={sml}>{i}  →  {o}</text>
            </g>
          ))}
        </svg>
      </Frame>
      <Frame title={t.chartTitle} caption={t.chartCaption}>
        <svg viewBox="0 0 560 210" className="h-auto w-full max-w-[640px]" role="img" aria-label="BOD removal by ETP stage">
          {bars.map((v, i) => (
            <g key={i}>
              <rect x={45 + i * 130} y={150 - v * 1.25} width={78} height={v * 1.25} rx={6}
                fill={["#e2e8f0", "#bfdbfe", "#99f6e4", "#bbf7d0"][i]} stroke="#94a3b8" />
              {t.stage[i].split("\n").map((line, li) => (
                <text key={li} x={84 + i * 130} y={168 + li * 13} textAnchor="middle" style={sml}>{line}</text>
              ))}
              <text x={84 + i * 130} y={140 - v * 1.25} textAnchor="middle" style={bold}>{t.stageNote[i]}</text>
            </g>
          ))}
          <line x1={30} y1={150} x2={545} y2={150} stroke="#94a3b8" strokeWidth={2} />
        </svg>
      </Frame>
    </div>
  );
}

function DafDiagram({ lang }: { lang: Lang }) {
  const t = L[lang];
  const bubbles = Array.from({ length: 26 }, (_, i) => [70 + (i % 9) * 42, 128 - Math.floor(i / 9) * 26] as const);
  return (
    <Frame title={t.dafTitle} caption={t.dafCaption}>
      <svg viewBox="0 0 560 215" className="h-auto w-full max-w-[640px]" role="img" aria-label="DAF tank diagram">
        <rect x={40} y={45} width={430} height={120} rx={10} fill="#e0f2fe" stroke="#0284c7" strokeWidth={2} />
        <rect x={40} y={45} width={430} height={20} rx={10} fill="#f59e0b" opacity={0.85} />
        <text x={255} y={38} textAnchor="middle" style={bold}>{lang === "hi" ? "Upar tairti grease — scraper hatata hai" : "Floating grease — removed by scraper"}</text>
        {bubbles.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#ffffff" stroke="#38bdf8" />)}
        <path d="M40 185 L40 165 M470 185 L470 165" stroke="#0284c7" strokeWidth={2} />
        <text x={40} y={202} style={lbl}>{lang === "hi" ? "Ganda paani andar →" : "Raw effluent in →"}</text>
        <text x={470} y={202} textAnchor="end" style={lbl}>{lang === "hi" ? "→ Saaf paani aage" : "→ Clarified water out"}</text>
        <text x={255} y={112} textAnchor="middle" style={sml}>{lang === "hi" ? "Hawa ke bubble 10–100 micron" : "Air bubbles 10–100 microns"}</text>
        <rect x={485} y={70} width={62} height={52} rx={8} fill="#fef3c7" stroke="#d97706" />
        <text x={516} y={92} textAnchor="middle" style={bold}>FOG</text>
        <text x={516} y={107} textAnchor="middle" style={sml}>70–95%</text>
      </svg>
    </Frame>
  );
}

function AerationDiagram({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <Frame title={t.aeroTitle} caption={t.aeroCaption}>
      <svg viewBox="0 0 560 230" className="h-auto w-full max-w-[640px]" role="img" aria-label="Aeration tank and clarifier diagram">
        <rect x={25} y={55} width={235} height={110} rx={10} fill="#ccfbf1" stroke="#0d9488" strokeWidth={2} />
        <text x={142} y={45} textAnchor="middle" style={bold}>{lang === "hi" ? "Aeration Tank" : "Aeration Tank"}</text>
        <text x={142} y={82} textAnchor="middle" style={sml}>DO 2–4 mg/L • MLSS 2000–4000 mg/L</text>
        {[60, 105, 150, 195].map((x) => (
          <g key={x}>
            <line x1={x} y1={158} x2={x} y2={118} stroke="#0d9488" strokeWidth={2} />
            <circle cx={x} cy={108} r={6} fill="#ffffff" stroke="#0d9488" />
            <circle cx={x + 9} cy={94} r={4} fill="#ffffff" stroke="#0d9488" />
          </g>
        ))}
        <text x={142} y={182} textAnchor="middle" style={sml}>{lang === "hi" ? "Neeche se hawa (diffuser)" : "Air from diffusers below"}</text>
        <path d="M268 110 L318 110 M306 101 L319 110 L306 119" stroke="#475569" strokeWidth={2} fill="none" />
        <path d="M330 165 L535 165 L500 75 L365 75 Z" fill="#ede9fe" stroke="#7c3aed" strokeWidth={2} />
        <rect x={345} y={138} width={175} height={24} fill="#c4b5fd" opacity={0.8} />
        <text x={432} y={65} textAnchor="middle" style={bold}>{lang === "hi" ? "Clarifier (sludge baithta hai)" : "Clarifier (sludge settles)"}</text>
        <text x={432} y={100} textAnchor="middle" style={sml}>{lang === "hi" ? "Upar saaf paani →" : "Clear water on top →"}</text>
        <text x={432} y={154} textAnchor="middle" style={sml}>{lang === "hi" ? "Baitha sludge" : "Settled sludge"}</text>
        <path d="M400 165 L400 198 L150 198" stroke="#7c3aed" strokeWidth={2} fill="none" strokeDasharray="5 4" />
        <text x={275} y={214} textAnchor="middle" style={lbl}>RAS 25–75% {lang === "hi" ? "wapas aeration me" : "returned to aeration"}</text>
        <text x={500} y={198} style={lbl}>WAS →</text>
      </svg>
    </Frame>
  );
}

function SludgeLine({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <Frame title={t.sludgeTitle} caption={t.sludgeCaption}>
      <svg viewBox="0 0 560 120" className="h-auto w-full max-w-[640px]" role="img" aria-label="Sludge handling line">
        {t.sludgeSteps.map((s, i) => (
          <g key={s}>
            <rect x={8 + i * 112} y={35} width={96} height={52} rx={10}
              fill={["#ede9fe", "#e0e7ff", "#fef3c7", "#ffedd5", "#dcfce7"][i]} stroke="#94a3b8" />
            {s.split("\n").map((line, li) => (
              <text key={li} x={56 + i * 112} y={58 + li * 14} textAnchor="middle" style={li === 0 ? bold : sml}>{line}</text>
            ))}
            {i < 4 && <path d={`M ${106 + i * 112} 61 L ${118 + i * 112} 61 M ${112 + i * 112} 55 L ${119 + i * 112} 61 L ${112 + i * 112} 67`} stroke="#475569" strokeWidth={2} fill="none" />}
          </g>
        ))}
      </svg>
    </Frame>
  );
}

function SimpleTable({ head, rows }: { head: readonly string[]; rows: readonly (readonly string[])[] }) {
  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-[520px] text-left text-[13px]">
        <thead>
          <tr className="bg-slate-50">
            {head.map((h) => <th key={h} className="border-b border-slate-200 px-3 py-2 font-bold text-slate-700">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 ? "bg-slate-50/60" : "bg-white"}>
              {r.map((c, j) => (
                <td key={j} className={`border-b border-slate-100 px-3 py-2 align-top ${j === 0 ? "font-semibold text-slate-900" : "text-slate-700"}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const H = ({ children }: { children: React.ReactNode }) => (
  <h3 className="mt-6 mb-2 text-base font-bold text-emerald-900">{children}</h3>
);

export function EtpOperationTopic({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <h2 className="text-lg font-bold text-slate-900 sm:text-xl">{t.opTitle}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">{t.opIntro}</p>
      <DafDiagram lang={lang} />
      <AerationDiagram lang={lang} />
      <H>{t.dailyTitle}</H>
      <SimpleTable head={t.checkHead} rows={t.checks} />
      <H>{t.labTitle}</H>
      <SimpleTable head={t.labHead} rows={t.lab} />
      <H>{t.troubleTitle}</H>
      <SimpleTable head={t.troubleHead} rows={t.trouble} />
      <SludgeLine lang={lang} />
      <H>{t.safetyTitle}</H>
      <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
        {t.safety.map((s) => <li key={s}>{s}</li>)}
      </ul>
    </div>
  );
}

export function EtpDesignTopic({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <h2 className="text-lg font-bold text-slate-900 sm:text-xl">{t.designTitle}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">{t.designIntro}</p>
      <H>{t.givenTitle}</H>
      <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
        {t.given.map((g) => <li key={g}>{g}</li>)}
      </ul>
      <H>{t.stepsTitle}</H>
      <SimpleTable head={t.stepsHead} rows={t.steps} />
      <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        {t.designNote}
      </div>
      <AerationDiagram lang={lang} />
    </div>
  );
}
