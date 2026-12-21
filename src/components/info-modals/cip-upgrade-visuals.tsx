"use client";

// CIP upgrade (2026-12-21): at-a-glance CIP cycle with typical parameters,
// Sinner's circle (TACT), labelled spray-ball / CIP-circuit diagrams, and
// two new practical topics — Validation Checklist & Thresholds and
// Troubleshooting. Every number is identical in English and Hinglish; only
// the explanation language changes with the global language toggle.
// Parameters are typical starting points — the plant's validated CIP
// recipe, chemical supplier recommendation and audit requirement stay final.

type Lang = "hi" | "en";

const L = {
  hi: {
    glanceTitle: "Ek Nazar Mein — Standard CIP Cycle (Typical Parameters)",
    glanceCaption:
      "Har step ka kaam alag hai — ek step kamzor ho to poora CIP fail hota hai. Neeche ke number dono language me same hain; ye typical starting point hain, apne plant ki validated recipe aur chemical supplier ki sifarish hi final hai.",
    steps: [
      { name: "1. Pre-rinse (Pehli Dhulai)", note: "40–50 °C paani, 5–10 min — bacha doodh/soil bahar, drain me recovery ka mauka.", color: "bg-sky-100 border-sky-300 text-sky-900" },
      { name: "2. Alkali Wash (Caustic)", note: "1.0–2.0% NaOH, 70–80 °C, 20–30 min — fat aur protein ghulata hai (saponification).", color: "bg-orange-100 border-orange-300 text-orange-900" },
      { name: "3. Intermediate Rinse", note: "Saaf paani, 5 min — caustic bahar, taaki acid bekaar na jaye (neutralization loss).", color: "bg-cyan-100 border-cyan-300 text-cyan-900" },
      { name: "4. Acid Wash", note: "0.5–1.0% HNO3, 60–70 °C, 15–20 min — milk stone / mineral scale ghulata hai. Roz nahi, schedule se (jaise hafta me 2–3 baar, plant ke hisab se).", color: "bg-purple-100 border-purple-300 text-purple-900" },
      { name: "5. Final Rinse", note: "Saaf paani jab tak pH neutral (6.5–7.5) aur conductivity paani jaisi — chemical residue zero.", color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
      { name: "6. Sanitization", note: "Hot water 85 °C / 15 min ya chemical sanitizer label ke hisab se — phir drain, band system rakho.", color: "bg-red-100 border-red-300 text-red-900" },
    ],
    tactTitle: "Sinner's Circle (TACT) — Chaar Taakat, Ek Nateeja",
    tact: [
      "T — Time (Samay): contact time kam = soil adhoora ghulega",
      "A — Action (Flow/Mechanical): line me velocity lagbhag 1.5 m/s, tank me spray-ball coverage poora",
      "C — Concentration (Chemical ki Taakat): kam = safai nahi, zyada = gasket/seal kharab + paisa barbaad",
      "T — Temperature (Garmi): thanda caustic fat ko jama deta hai; sahi garam hi kaam karega",
      "Ek kam karo to doosra badhana padega — chaaro ka balance hi validated recipe hai",
    ],
    sprayTitle: "Spray Ball + Tank — Coverage hi Safai Hai",
    spray: [
      "Spray ball tank ke upar beech me, poori deewar par solution ki film girni chahiye — sookhi jagah = gandi jagah",
      "Shadow area dekho: agitator, manway, inlet pipe ke peeche spray nahi pahunchta — wahan alag dhyaan",
      "Riboflavin test se coverage check hota hai — UV light me chamke to wahan solution nahi gaya",
      "Spray ball ke chhed band ho jayein to pattern bigad jata hai — mahine me ek baar khol kar dekho",
    ],
    circuitTitle: "CIP Circuit — Labelled Diagram ke Points",
    circuit: [
      "CIP tank (alkali/acid alag ya ek hi tank sequence se) → pump → heat exchanger → line/tank → return",
      "Return line me conductivity + temperature sensor — yahi batata hai solution sahi taakat/garmi par hai ya nahi",
      "Dead leg (band sira) 1.5× pipe diameter se lamba na ho — wahan solution ghumta nahi, biofilm banta hai",
      "Valve seat leak ho to chemical product me ja sakta hai — mix-proof valve aur seat check zaroori",
      "Har CIP ka record: date, circuit, chemical %, temperature, time, operator — audit yahi maangta hai",
    ],
    checkTitle: "Validation Checklist aur Action Thresholds",
    checkIntro:
      "CIP ho gaya kehna kaafi nahi — saboot chahiye ki safai hui. Neeche operator checklist, verification test aur threshold table hai. Number dono language me same hain.",
    dailyTitle: "Har CIP / Roz ki Jaanch (Checklist)",
    checkHead: ["Kab", "Kya check karo", "Galat mile to pehla step"],
    checks: [
      ["Har CIP", "Alkali % titration se (jaise 1.0–2.0%), temperature 70–80 °C record me", "Kam ho to solution banao/badlo — kamzor CIP dobara karna padega"],
      ["Har CIP", "Final rinse pH 6.5–7.5, conductivity saaf paani jaisi", "Rinse jaari rakho — chemical residue wala plant start mat karo"],
      ["Har CIP", "Flow/velocity sahi (line me lagbhag 1.5 m/s), spray pressure normal", "Pump/strainer/spray ball check karo — kam flow = kam safai"],
      ["Roz", "ATP swab critical jagah par (filler, tank outlet, valve) — RLU record", "Limit se upar = dobara CIP + kaaran dhoondho, sirf swab mat dohrao"],
      ["Hafta (weekly)", "Visual inspection torch se — milk stone, chamak, badboo, gasket haalat", "Scale dikhe to acid schedule badhao, gasket badlo"],
      ["Mahina (monthly)", "Riboflavin coverage test + spray ball khol kar jaanch", "Shadow area mile to spray ball badlo/jagah sahi karo"],
      ["Mahina (monthly)", "Micro result trend (TVC/coliform rinse water ya surface)", "Badhta trend = biofilm ka sanket, deep CIP + inspection plan"],
    ],
    threshTitle: "Action Threshold — Kab Rukna Hai (Typical)",
    threshHead: ["Signal", "Threshold (typical)", "Action"],
    thresh: [
      ["Final rinse pH", "6.5–7.5 ke bahar", "Plant start NAHI — rinse jaari, valve leak check karo"],
      ["ATP swab (surface)", "10 RLU se kam pass, 10–30 caution, 30 se zyada fail", "Fail = dobara CIP; caution = re-rinse + dobara swab (apne meter ki limit final)"],
      ["Alkali concentration", "Recipe se kam (jaise 1.0% se neeche)", "Solution recharge karo, CIP dobara — aadhi safai par production nahi"],
      ["Alkali temperature", "70 °C se neeche gir jaye", "Heat exchanger/steam check, time badhao ya dobara garam karke chalao"],
      ["Micro (rinse/surface)", "Coliform mile ya TVC lagatar badhe", "QA ko batao, biofilm inspection, sanitization review"],
      ["Dikhne wala soil/scale", "1 bhi jagah", "Us circuit ka CIP fail maano — kaaran sudhaar kar dobara karo"],
    ],
    threshNote:
      "ATP limit meter aur surface ke hisab se badalti hai — apne plant ki validated limit hi final hai. Threshold ka matlab hai: number cross ho to action likha ho, sirf record bharna kaafi nahi.",
    calcTitle: "Design Calculation — Worked Example (Seekhne ke Liye)",
    calc: [
      "Alkali banana: 500 L tank me 1.5% NaOH chahiye to NaOH = 500 × 1.5 ÷ 100 = 7.5 kg (100% basis par; commercial caustic ki purity se hisab badlega).",
      "Flow velocity: DN50 line (andar ka diameter lagbhag 50 mm) me 1.5 m/s ke liye flow = 1.5 × π × (0.025)² ≈ 0.00295 m³/s ≈ 10.6 m³/h ≈ 10,600 L/h.",
      "Acid banana: 500 L me 0.8% HNO3 = 500 × 0.8 ÷ 100 = 4.0 kg (100% basis par).",
      "Note: ye seekhne ke example hain — asli recipe chemical supplier + validation se final hoti hai, andaz se nahi.",
    ],
    troubleTitle: "Troubleshooting — Problem, Kaaran, Upaay",
    troubleIntro:
      "CIP ke baad bhi gandagi dikhe to pehla sawaal chemical badhana nahi, kaaran hai — TACT ke chaar me se kaun kamzor hai. Number dono language me same hain.",
    troubleHead: ["Problem dikhe to", "Aam kaaran", "Upaay"],
    trouble: [
      ["Safed parat / milk stone", "Acid wash kam ya schedule toota, paani hard, alkali zyada garam se protein jam gaya", "Acid schedule sahi karo, water softener check, pre-rinse temperature 50 °C se upar nahi"],
      ["Chiknahat / fat ki film", "Alkali thanda ya kam %, time kam", "Temperature 70–80 °C, % titration se confirm, time poora do"],
      ["Badboo CIP ke baad bhi", "Dead leg, gasket ke neeche soil, drain back-flow, biofilm", "Dead leg chhota karo, gasket khol kar dekho, biofilm ke liye enzyme/oxidizer step"],
      ["ATP baar-baar fail ek hi jagah", "Shadow area, spray ball band, khurduri/kati surface", "Riboflavin test, spray ball saaf/badlo, surface polish ya hissa badlo"],
      ["Final rinse pH neutral nahi", "Valve seat leak, tank me chemical ruka, rinse time kam", "Seat check, drain point kholo, rinse conductivity par khatm karo"],
      ["Gasket phool gaye / leak", "Chemical % zyada, galat chemical, temperature zyada", "Recipe par wapas, EPDM/food-grade gasket, supplier se compatibility confirm"],
      ["Caustic jaldi kamzor padta hai", "Soil load zyada, pre-rinse kamzor, CO2 se carbonate banna, paani hard", "Pre-rinse sudhaaro, titration trend dekho, tank dhaka rakho"],
      ["Micro count badh raha hai", "Biofilm, sanitization kamzor, CIP ke baad system khula/gila pada", "Sanitization review, CIP ke baad band + drain, zaroorat par SIP"],
    ],
    safetyTitle: "Safety — Caustic/Acid me Kabhi Compromise Nahi",
    safety: [
      "PPE hamesha: chemical gloves, goggles/face shield, apron — caustic aankh ke liye sabse khatarnak hai.",
      "Acid hamesha paani me milao, paani acid me kabhi nahi; caustic ghulne par garam hota hai, dheere milao.",
      "Chemical store alag, label ke saath, MSDS paas rakho; khaali drum me doosra chemical kabhi nahi.",
      "Line kholne se pehle pressure zero + drain confirm karo — garam caustic ka jhatka jaanleva ho sakta hai.",
      "Aankh/skin par lage to turant khoob paani se dhoyo aur medical help lo — pehle dhona, phir report.",
    ],
  },
  en: {
    glanceTitle: "At a Glance — Standard CIP Cycle (Typical Parameters)",
    glanceCaption:
      "Every step has a different job — one weak step fails the whole CIP. The numbers below are identical in both languages; they are typical starting points, your plant's validated recipe and the chemical supplier's recommendation stay final.",
    steps: [
      { name: "1. Pre-rinse", note: "Water at 40–50 °C, 5–10 min — leftover milk/soil out, chance to recover product to drain.", color: "bg-sky-100 border-sky-300 text-sky-900" },
      { name: "2. Alkali Wash (Caustic)", note: "1.0–2.0% NaOH, 70–80 °C, 20–30 min — dissolves fat and protein (saponification).", color: "bg-orange-100 border-orange-300 text-orange-900" },
      { name: "3. Intermediate Rinse", note: "Clean water, 5 min — caustic out, so the acid is not wasted (neutralization loss).", color: "bg-cyan-100 border-cyan-300 text-cyan-900" },
      { name: "4. Acid Wash", note: "0.5–1.0% HNO3, 60–70 °C, 15–20 min — dissolves milk stone / mineral scale. Not daily; on schedule (e.g. 2–3 times a week, as per plant).", color: "bg-purple-100 border-purple-300 text-purple-900" },
      { name: "5. Final Rinse", note: "Clean water until pH is neutral (6.5–7.5) and conductivity matches water — zero chemical residue.", color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
      { name: "6. Sanitization", note: "Hot water 85 °C / 15 min or chemical sanitizer as per label — then drain and keep the system closed.", color: "bg-red-100 border-red-300 text-red-900" },
    ],
    tactTitle: "Sinner's Circle (TACT) — Four Forces, One Result",
    tact: [
      "T — Time: short contact time = soil only half dissolved",
      "A — Action (flow/mechanical): about 1.5 m/s velocity in lines, full spray-ball coverage in tanks",
      "C — Concentration (chemical strength): too low = no cleaning, too high = gasket/seal damage + wasted money",
      "T — Temperature: cold caustic sets fat solid; only the right heat works",
      "Reduce one and another must increase — the balance of all four is the validated recipe",
    ],
    sprayTitle: "Spray Ball + Tank — Coverage Is Cleaning",
    spray: [
      "Spray ball centred at the tank top; a film of solution must fall over the whole wall — a dry patch is a dirty patch",
      "Watch shadow areas: behind the agitator, manway and inlet pipe the spray does not reach — extra attention there",
      "Coverage is checked by the riboflavin test — glow under UV light means solution did not reach there",
      "Blocked spray-ball holes distort the pattern — open and inspect once a month",
    ],
    circuitTitle: "CIP Circuit — Labelled Diagram Points",
    circuit: [
      "CIP tank (separate alkali/acid, or one tank in sequence) → pump → heat exchanger → line/tank → return",
      "Conductivity + temperature sensors in the return line — they tell whether strength/heat are right",
      "Dead legs no longer than 1.5× pipe diameter — solution does not circulate there and biofilm grows",
      "A leaking valve seat can send chemical into product — mix-proof valves and seat checks are essential",
      "Record every CIP: date, circuit, chemical %, temperature, time, operator — audit asks for exactly this",
    ],
    checkTitle: "Validation Checklist and Action Thresholds",
    checkIntro:
      "Saying CIP is done is not enough — proof of cleaning is needed. Below are the operator checklist, verification tests and threshold table. Numbers are identical in both languages.",
    dailyTitle: "Every CIP / Daily Inspection (Checklist)",
    checkHead: ["When", "What to check", "First step if wrong"],
    checks: [
      ["Every CIP", "Alkali % by titration (e.g. 1.0–2.0%), temperature 70–80 °C in the record", "If low, make up/replace solution — a weak CIP must be repeated"],
      ["Every CIP", "Final rinse pH 6.5–7.5, conductivity like clean water", "Keep rinsing — never start the plant with chemical residue"],
      ["Every CIP", "Flow/velocity right (about 1.5 m/s in lines), spray pressure normal", "Check pump/strainer/spray ball — low flow means low cleaning"],
      ["Daily", "ATP swab at critical points (filler, tank outlet, valve) — record RLU", "Above limit = repeat CIP + find the cause, do not just re-swab"],
      ["Weekly", "Visual inspection with torch — milk stone, shine, smell, gasket condition", "Scale seen: increase acid schedule, replace gaskets"],
      ["Monthly", "Riboflavin coverage test + open and inspect the spray ball", "Shadow area found: replace/reposition the spray ball"],
      ["Monthly", "Micro result trend (TVC/coliform in rinse water or on surface)", "Rising trend = sign of biofilm; deep CIP + inspection plan"],
    ],
    threshTitle: "Action Thresholds — When to Stop (Typical)",
    threshHead: ["Signal", "Threshold (typical)", "Action"],
    thresh: [
      ["Final rinse pH", "Outside 6.5–7.5", "Do NOT start the plant — keep rinsing, check valve leaks"],
      ["ATP swab (surface)", "Below 10 RLU pass, 10–30 caution, above 30 fail", "Fail = repeat CIP; caution = re-rinse + re-swab (your meter's limit is final)"],
      ["Alkali concentration", "Below recipe (e.g. under 1.0%)", "Recharge solution and repeat CIP — no production on half cleaning"],
      ["Alkali temperature", "Falls below 70 °C", "Check heat exchanger/steam; extend time or reheat and rerun"],
      ["Micro (rinse/surface)", "Coliform found or TVC rising steadily", "Inform QA, biofilm inspection, sanitization review"],
      ["Visible soil/scale", "Even 1 spot", "Treat that circuit's CIP as failed — fix the cause and repeat"],
    ],
    threshNote:
      "ATP limits vary by meter and surface — your plant's validated limit stays final. A threshold means: when a number is crossed, the action is written down; filling the record alone is not enough.",
    calcTitle: "Design Calculation — Worked Example (For Learning)",
    calc: [
      "Making alkali: for 1.5% NaOH in a 500 L tank, NaOH = 500 × 1.5 ÷ 100 = 7.5 kg (on 100% basis; commercial caustic purity changes the figure).",
      "Flow velocity: for 1.5 m/s in a DN50 line (inside diameter about 50 mm), flow = 1.5 × π × (0.025)² ≈ 0.00295 m³/s ≈ 10.6 m³/h ≈ 10,600 L/h.",
      "Making acid: 0.8% HNO3 in 500 L = 500 × 0.8 ÷ 100 = 4.0 kg (on 100% basis).",
      "Note: these are learning examples — the real recipe is finalized with the chemical supplier + validation, never by guesswork.",
    ],
    troubleTitle: "Troubleshooting — Problem, Cause, Remedy",
    troubleIntro:
      "When soil remains after CIP, the first question is the cause, not more chemical — which of the four TACT forces is weak. Numbers are identical in both languages.",
    troubleHead: ["Problem seen", "Common cause", "Remedy"],
    trouble: [
      ["White layer / milk stone", "Acid wash too little or schedule broken, hard water, protein baked by over-hot alkali", "Fix the acid schedule, check the water softener, pre-rinse not above 50 °C"],
      ["Greasy film / fat layer", "Alkali cold or low %, time too short", "Temperature 70–80 °C, confirm % by titration, give full time"],
      ["Smell even after CIP", "Dead leg, soil under gaskets, drain back-flow, biofilm", "Shorten dead legs, open and check gaskets, enzyme/oxidizer step for biofilm"],
      ["ATP fails again and again at one spot", "Shadow area, blocked spray ball, rough/cut surface", "Riboflavin test, clean/replace spray ball, polish surface or replace the part"],
      ["Final rinse pH not neutral", "Valve seat leak, chemical held up in tank, rinse too short", "Check seats, open drain points, end rinse on conductivity"],
      ["Gaskets swollen / leaking", "Chemical % too high, wrong chemical, temperature too high", "Back to recipe, EPDM/food-grade gaskets, confirm compatibility with supplier"],
      ["Caustic weakens quickly", "High soil load, weak pre-rinse, carbonate formation from CO2, hard water", "Improve pre-rinse, watch titration trend, keep the tank covered"],
      ["Micro count rising", "Biofilm, weak sanitization, system left open/wet after CIP", "Sanitization review, closed + drained after CIP, SIP where needed"],
    ],
    safetyTitle: "Safety — Never Compromise with Caustic/Acid",
    safety: [
      "PPE always: chemical gloves, goggles/face shield, apron — caustic is most dangerous to the eyes.",
      "Always add acid to water, never water to acid; caustic heats as it dissolves, add slowly.",
      "Chemical store separate and labelled, MSDS nearby; never put a different chemical in an empty drum.",
      "Before opening a line, confirm zero pressure + drained — a jet of hot caustic can be fatal.",
      "On eyes/skin, wash at once with plenty of water and get medical help — wash first, report after.",
    ],
  },
};

const Card = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl shadow-sm mb-4 sm:mb-5 w-full max-w-full min-w-0 overflow-hidden box-border">
    <div className="bg-gradient-to-r from-sky-700 to-sky-500 p-3 sm:p-5">
      <h2 className="text-sm sm:text-xl font-bold text-white leading-tight break-words">{title}</h2>
    </div>
    <div className="p-4 sm:p-6 text-sm sm:text-base text-gray-700 leading-relaxed min-w-0">{children}</div>
  </div>
);

const Table = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <div className="overflow-x-auto w-full max-w-full min-w-0 my-3 rounded-xl border border-gray-200">
    <table className="w-full min-w-[520px] text-xs sm:text-sm" style={{ borderCollapse: "collapse" }}>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} className="border border-gray-200 bg-slate-50 px-3 py-2 text-left font-semibold text-slate-700">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, j) => (
              <td key={j} className="border border-gray-200 px-3 py-2 align-top break-words">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export function CipAtAGlance({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <div className="w-full max-w-full min-w-0">
      <Card title={t.glanceTitle}>
        <p className="mb-3 break-words">{t.glanceCaption}</p>
        <div className="space-y-2" role="img" aria-label={t.glanceTitle}>
          {t.steps.map((s) => (
            <div key={s.name} className={`border-2 rounded-xl px-3 py-2 sm:px-4 sm:py-3 ${s.color}`}>
              <div className="font-bold text-[13px] sm:text-[15px] break-words">{s.name}</div>
              <div className="text-xs sm:text-sm break-words">{s.note}</div>
            </div>
          ))}
        </div>
        <h3 className="font-bold text-sky-900 mt-5 mb-2 text-sm sm:text-lg break-words">{t.tactTitle}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 min-w-0">
          {t.tact.map((x) => (
            <div key={x} className="bg-sky-50 border border-sky-200 rounded-lg px-3 py-2 text-xs sm:text-sm break-words min-w-0">{x}</div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5 min-w-0">
          <div className="min-w-0">
            <h3 className="font-bold text-sky-900 mb-2 text-sm sm:text-base break-words">{t.sprayTitle}</h3>
            <svg viewBox="0 0 300 190" className="w-full max-w-full h-auto rounded-xl border border-gray-200 bg-slate-50" role="img" aria-label={t.sprayTitle}>
              <path d="M70 30 h160 v110 a80 22 0 0 1 -160 0 z" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
              <line x1="150" y1="10" x2="150" y2="42" stroke="#0369a1" strokeWidth="4" />
              <circle cx="150" cy="50" r="10" fill="#0284c7" />
              <text x="150" y="54" fontSize="8" fontWeight="bold" textAnchor="middle" fill="#ffffff">SB</text>
              <g stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3">
                <line x1="142" y1="56" x2="78" y2="95" /><line x1="146" y1="59" x2="105" y2="125" />
                <line x1="150" y1="60" x2="150" y2="135" /><line x1="154" y1="59" x2="195" y2="125" />
                <line x1="158" y1="56" x2="222" y2="95" />
              </g>
              <rect x="140" y="152" width="20" height="16" fill="#0369a1" />
              <text x="150" y="184" fontSize="11" textAnchor="middle" fill="#334155">spray ball → full wall film → drain</text>
            </svg>
            <ul className="list-disc pl-5 space-y-1 mt-2 text-xs sm:text-sm">
              {t.spray.map((x) => <li key={x} className="break-words">{x}</li>)}
            </ul>
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-sky-900 mb-2 text-sm sm:text-base break-words">{t.circuitTitle}</h3>
            <svg viewBox="0 0 300 190" className="w-full max-w-full h-auto rounded-xl border border-gray-200 bg-slate-50" role="img" aria-label={t.circuitTitle}>
              <rect x="15" y="70" width="52" height="62" rx="6" fill="#ffedd5" stroke="#ea580c" strokeWidth="2" />
              <text x="41" y="98" fontSize="10" fontWeight="bold" textAnchor="middle" fill="#9a3412">CIP</text>
              <text x="41" y="112" fontSize="10" textAnchor="middle" fill="#9a3412">tank</text>
              <circle cx="100" cy="101" r="17" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
              <text x="100" y="105" fontSize="10" fontWeight="bold" textAnchor="middle" fill="#075985">P</text>
              <rect x="132" y="82" width="42" height="38" rx="5" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
              <text x="153" y="105" fontSize="10" fontWeight="bold" textAnchor="middle" fill="#991b1b">HX</text>
              <rect x="205" y="55" width="70" height="92" rx="8" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
              <text x="240" y="98" fontSize="10" fontWeight="bold" textAnchor="middle" fill="#166534">line /</text>
              <text x="240" y="112" fontSize="10" textAnchor="middle" fill="#166534">tank</text>
              <g stroke="#0369a1" strokeWidth="3" fill="none">
                <line x1="67" y1="101" x2="83" y2="101" /><line x1="117" y1="101" x2="132" y2="101" />
                <line x1="174" y1="101" x2="205" y2="101" />
                <path d="M240 147 v22 H41 v-37" strokeDasharray="5 4" />
              </g>
              <circle cx="150" cy="169" r="9" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2" />
              <text x="150" y="173" fontSize="8" fontWeight="bold" textAnchor="middle" fill="#854d0e">C/T</text>
              <text x="150" y="30" fontSize="11" textAnchor="middle" fill="#334155">supply →</text>
              <text x="205" y="184" fontSize="11" textAnchor="middle" fill="#334155">← return (conductivity/temp)</text>
            </svg>
            <ul className="list-disc pl-5 space-y-1 mt-2 text-xs sm:text-sm">
              {t.circuit.map((x) => <li key={x} className="break-words">{x}</li>)}
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}

export function CipChecklistTopic({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <Card title={t.checkTitle}>
      <p className="mb-2 break-words">{t.checkIntro}</p>
      <h3 className="font-bold text-sky-900 mt-4 mb-1 text-sm sm:text-lg break-words">{t.dailyTitle}</h3>
      <Table head={t.checkHead} rows={t.checks} />
      <h3 className="font-bold text-sky-900 mt-5 mb-1 text-sm sm:text-lg break-words">{t.threshTitle}</h3>
      <Table head={t.threshHead} rows={t.thresh} />
      <p className="text-xs sm:text-sm bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 break-words">{t.threshNote}</p>
      <h3 className="font-bold text-sky-900 mt-5 mb-2 text-sm sm:text-lg break-words">{t.calcTitle}</h3>
      <ul className="list-disc pl-5 space-y-1.5">
        {t.calc.map((x) => <li key={x} className="break-words">{x}</li>)}
      </ul>
    </Card>
  );
}

export function CipTroubleshootingTopic({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <Card title={t.troubleTitle}>
      <p className="mb-2 break-words">{t.troubleIntro}</p>
      <Table head={t.troubleHead} rows={t.trouble} />
      <h3 className="font-bold text-sky-900 mt-5 mb-2 text-sm sm:text-lg break-words">{t.safetyTitle}</h3>
      <ul className="list-disc pl-5 space-y-1.5">
        {t.safety.map((x) => <li key={x} className="break-words">{x}</li>)}
      </ul>
    </Card>
  );
}
