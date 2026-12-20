"use client";

// Pest Control upgrade (2026-12-20): at-a-glance zoning map, IPM pyramid,
// labelled ILT + rodent bait-station diagrams, and two new practical topics
// — Inspection Checklist & Thresholds and Troubleshooting. Every number is
// identical in English and Hinglish; only the explanation language changes
// with the global language toggle. Thresholds are typical starting points —
// the plant's own trend data and audit/customer requirement stay final.

type Lang = "hi" | "en";

const L = {
  hi: {
    glanceTitle: "Ek Nazar Mein — Plant Zoning Map (Risk ke Hisab se)",
    glanceCaption:
      "Bahar se andar jaate-jaate risk badhta hai, isliye monitoring sabse zyada andar (high-risk zone) me hoti hai. Neeche ke number dono language me same hain — ye typical starting point hain, apne plant ka trend data aur audit requirement hi final hai.",
    zones: [
      { name: "Zone 1 — Bahar (Perimeter)", note: "Boundary, parking, waste area. Rodent bait station har 15–30 m, ghaas/kachra saaf.", color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
      { name: "Zone 2 — Building ke Aas-Paas", note: "Deewar ke saath bait station har 10–15 m, darwaze par air curtain + door seal.", color: "bg-lime-100 border-lime-300 text-lime-900" },
      { name: "Zone 3 — Andar (Low-Risk)", note: "Store, packing bahar wala hissa. ILT + pheromone trap, weekly check.", color: "bg-amber-100 border-amber-300 text-amber-900" },
      { name: "Zone 4 — High-Risk (Processing)", note: "Filling/packing, powder area. Chemical spray NAHI — sirf monitoring, ILT glue-board, roz nazar.", color: "bg-red-100 border-red-300 text-red-900" },
    ],
    pyramidTitle: "IPM Pyramid — Pehle Rok-Thaam, Chemical Sabse Aakhir Me",
    pyramid: [
      "1. Safai + band darwaze/dararein (proofing) — keet aaye hi nahi",
      "2. Khana-paani band karo — spill, khula drain, kachra turant saaf",
      "3. Monitoring — ILT, pheromone trap, bait station se trend dekho",
      "4. Physical control — jaali, air curtain, heat treatment",
      "5. Chemical — sirf zaroorat par, label ke hisab se, trained aadmi se",
    ],
    iltTitle: "ILT (Insect Light Trap) — Sahi Jagah, Sahi Height",
    ilt: [
      "Height: floor se lagbhag 1.5–2 m, keet ki udaan wali line par",
      "Darwaze/khidki ke bilkul saamne NAHI — bahar ke keet andar kheench layega",
      "Khule product ke upar kabhi nahi — glue-board type use karo, zapper nahi",
      "Tube har 12 mahine badlo (UV kam ho jata hai, roshni dikhti rehti hai)",
      "Glue board weekly ginno — count hi trend hai, sirf saaf karna kaafi nahi",
    ],
    baitTitle: "Rodent Bait Station — Labelled Diagram ke Points",
    bait: [
      "Deewar se chipka kar rakho — chuha deewar ke saath chalta hai (thigmotaxis)",
      "Station band + lock wala ho, number aur map par location likhi ho",
      "Andar bait bandha (secured) ho — bahar kheench kar na le jaye",
      "Bahar wale station: zeher wala bait (label ke hisab se); andar: sirf monitoring block",
      "Har check me: bait khaya? droppings? naya raasta? — record me likho",
    ],
    checkTitle: "Inspection Checklist aur Action Thresholds",
    checkIntro:
      "Pest control ka matlab sirf spray nahi — roz/hafta ki jaanch aur number par action. Neeche operator ke liye checklist, servicing frequency aur threshold table hai. Number dono language me same hain.",
    dailyTitle: "Roz / Hafta ki Jaanch (Checklist)",
    checkHead: ["Kab", "Kya check karo", "Galat mile to pehla step"],
    checks: [
      ["Roz", "Darwaze band hain? Air curtain chal raha hai? Spill/kachra pada hai?", "Turant saaf karo, supervisor ko batao — yehi sabse bada control hai"],
      ["Roz", "Drain me paani ruka hai? Badboo aa rahi hai?", "Drain brush + saaf karo — drain fly yahin banti hai"],
      ["Hafta (weekly)", "ILT glue board ginno aur badlo, count record karo", "Count achanak badha = source dhoondho, sirf board mat badlo"],
      ["Hafta (weekly)", "Pheromone trap (SPP) count — powder/store area", "Count badha to stock FIFO aur purana maal check karo"],
      ["2 hafta / mahina", "Bait station check — bait khaya, droppings, nuksan", "Activity mile to aas-paas proofing + extra monitoring badhao"],
      ["Mahina (monthly)", "Poori building proofing walk — dararein, jaali, pipe entry", "Photo ke saath list banao, maintenance ko kaam do, date fix karo"],
      ["Mahina (monthly)", "Trend graph review — ILT, trap, bait teeno ka", "Upar jaata trend = root cause meeting, chemical badhana aakhri step"],
    ],
    threshTitle: "Action Threshold — Kab Action Lena Hai (Typical)",
    threshHead: ["Signal", "Threshold (typical)", "Action"],
    thresh: [
      ["High-risk zone me zinda keet", "1 bhi dikhe", "Turant roko, source dhoondho, QA ko batao — product risk check"],
      ["ILT count (ek hafta)", "Pichhle 4 hafte ke average se 2 guna", "Entry point + safai audit, tube/board check"],
      ["Pheromone trap (SPP)", "Lagatar 2 check me badhta count", "Stock rotation, purana maal alag, deep cleaning plan"],
      ["Bait station activity", "Bait khaya ya taaze droppings", "Aas-paas proofing, extra station, 1 hafte me re-check"],
      ["Andar chuha dikha / droppings", "1 bhi saboot", "Emergency response — raasta band karo, QA + pest vendor turant"],
      ["Customer complaint (keet)", "1 bhi", "Batch trace karo, usi line ka pura pest record review karo"],
    ],
    threshNote:
      "Ye threshold shuruaat ke liye hain. 3 mahine ka apna data ban jaye to plant apne number fix kare — audit me wahi number aur uspar liya action dikhana hota hai.",
    troubleTitle: "Troubleshooting — Problem, Kaaran, Upaay",
    troubleIntro:
      "Keet zyada dikhe to pehla sawaal spray nahi, kaaran hai. Neeche aam problems ke kaaran aur upaay diye hain. Number dono language me same hain.",
    troubleHead: ["Problem dikhe to", "Aam kaaran", "Upaay"],
    trouble: [
      ["Makkhi achanak zyada", "Darwaza khula, air curtain band, bahar kachra/waste, drain ganda", "Entry band karo, waste roz uthao, drain saaf — spray baad me"],
      ["Drain fly (chhoti makkhi drain par)", "Drain ki biofilm/sludge me breeding", "Drain brush se ragdo + enzymatic cleaner; fogging kaam nahi karegi"],
      ["Powder me keet / jaala (SPP)", "Purana stock, FIFO toota, garmi-nami, khula bag", "Purana maal alag karo, deep cleaning, pheromone trend dekho"],
      ["Cockroach raat ko dikhe", "Motor/panel ki garmi, paani ki leak, khana ke tukde", "Leak band, safai, gel bait (label se) — spray se failte hain"],
      ["Chuhe ke droppings andar", "Pipe/darwaze ke neeche gap, bahar ghaas-kachra", "Gap band (proofing), bahar saaf, monitoring badhao, QA ko batao"],
      ["ILT par count kam, par keet dikhte hain", "Tube purani (UV khatm), ILT galat jagah/height par", "Tube 12 mahine par badlo, jagah-height sahi karo"],
      ["Bait kha hi nahi raha", "Station galat jagah, aas-paas khana zyada, bait purana", "Deewar se chipkao, khana band karo, taaza bait rakho"],
      ["Baar-baar wahi jagah keet", "Chhupa source — false ceiling, machine ke neeche, dead space", "Torch se deep inspection, khol kar safai, photo record rakho"],
    ],
    safetyTitle: "Safety — Chemical me Kabhi Compromise Nahi",
    safety: [
      "Chemical sirf label ke hisab se, trained aur licensed aadmi hi lagaye — dose khud se mat badhao.",
      "High-risk/food-contact area me spray nahi; product aur packing pehle hatao ya dhako.",
      "PPE pehno (gloves, mask, goggles), chemical ka store alag band jagah me, label ke saath.",
      "Har treatment ka record: date, jagah, chemical, dose, lagane wala — audit yahi maangta hai.",
    ],
  },
  en: {
    glanceTitle: "At a Glance — Plant Zoning Map (By Risk)",
    glanceCaption:
      "Risk rises as you move from outside to inside, so monitoring is heaviest in the inner high-risk zone. The numbers below are identical in both languages — they are typical starting points; your plant's trend data and audit requirement stay final.",
    zones: [
      { name: "Zone 1 — Outside (Perimeter)", note: "Boundary, parking, waste area. Rodent bait stations every 15–30 m, grass/rubbish cleared.", color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
      { name: "Zone 2 — Around the Building", note: "Bait stations along the wall every 10–15 m, air curtain + door seal at entrances.", color: "bg-lime-100 border-lime-300 text-lime-900" },
      { name: "Zone 3 — Inside (Low-Risk)", note: "Stores, outer packing area. ILTs + pheromone traps, weekly check.", color: "bg-amber-100 border-amber-300 text-amber-900" },
      { name: "Zone 4 — High-Risk (Processing)", note: "Filling/packing, powder area. NO chemical spray — monitoring only, glue-board ILTs, daily watch.", color: "bg-red-100 border-red-300 text-red-900" },
    ],
    pyramidTitle: "IPM Pyramid — Prevention First, Chemical Last",
    pyramid: [
      "1. Cleaning + proofing (sealed doors/gaps) — pests never enter",
      "2. Remove food and water — spills, open drains, waste cleaned at once",
      "3. Monitoring — ILTs, pheromone traps, bait stations show the trend",
      "4. Physical control — mesh, air curtains, heat treatment",
      "5. Chemical — only when needed, as per label, by a trained person",
    ],
    iltTitle: "ILT (Insect Light Trap) — Right Place, Right Height",
    ilt: [
      "Height: about 1.5–2 m from the floor, on the insects' flight line",
      "NOT directly facing a door/window — it pulls outside insects in",
      "Never above open product — use glue-board type, not a zapper",
      "Change tubes every 12 months (UV fades while visible light remains)",
      "Count the glue board weekly — the count is the trend, cleaning alone is not enough",
    ],
    baitTitle: "Rodent Bait Station — Labelled Diagram Points",
    bait: [
      "Place flush against the wall — rats travel along walls (thigmotaxis)",
      "Station closed and locked, numbered, with its location on the map",
      "Bait secured inside — it must not be dragged out",
      "Outside stations: toxic bait (as per label); inside: monitoring blocks only",
      "Every check: bait taken? droppings? new run? — write it in the record",
    ],
    checkTitle: "Inspection Checklist and Action Thresholds",
    checkIntro:
      "Pest control is not just spraying — it is daily/weekly inspection and action on numbers. Below are the operator checklist, servicing frequency and threshold table. Numbers are identical in both languages.",
    dailyTitle: "Daily / Weekly Inspection (Checklist)",
    checkHead: ["When", "What to check", "First step if wrong"],
    checks: [
      ["Daily", "Doors closed? Air curtain running? Spills/waste lying around?", "Clean at once, inform the supervisor — this is the biggest control"],
      ["Daily", "Standing water in drains? Bad smell?", "Brush and clean the drain — drain flies breed here"],
      ["Weekly", "Count and change ILT glue boards, record the count", "Sudden rise = find the source, do not just change the board"],
      ["Weekly", "Pheromone trap (SPP) count — powder/store area", "Rising count: check stock FIFO and old material"],
      ["Fortnightly / monthly", "Bait station check — bait taken, droppings, damage", "Activity found: proofing nearby + extra monitoring"],
      ["Monthly", "Full building proofing walk — gaps, mesh, pipe entries", "Photo list, assign to maintenance, fix a date"],
      ["Monthly", "Trend graph review — ILT, traps and bait together", "Rising trend = root-cause meeting; more chemical is the last step"],
    ],
    threshTitle: "Action Thresholds — When to Act (Typical)",
    threshHead: ["Signal", "Threshold (typical)", "Action"],
    thresh: [
      ["Live insect in high-risk zone", "Even 1 seen", "Stop at once, find the source, inform QA — product risk check"],
      ["ILT count (one week)", "2× the previous 4-week average", "Entry-point + cleaning audit, check tube/board"],
      ["Pheromone trap (SPP)", "Rising count in 2 checks in a row", "Stock rotation, separate old material, deep-cleaning plan"],
      ["Bait station activity", "Bait taken or fresh droppings", "Proofing nearby, extra stations, re-check in 1 week"],
      ["Rat seen / droppings inside", "Even 1 evidence", "Emergency response — close the entry, QA + pest vendor at once"],
      ["Customer complaint (insect)", "Even 1", "Trace the batch, review the full pest record of that line"],
    ],
    threshNote:
      "These thresholds are a starting point. Once you have 3 months of your own data, fix the plant's own numbers — in audit you show those numbers and the action taken on them.",
    troubleTitle: "Troubleshooting — Problem, Cause, Remedy",
    troubleIntro:
      "When insects increase, the first question is the cause, not the spray. Common problems with causes and remedies are below. Numbers are identical in both languages.",
    troubleHead: ["Problem seen", "Common cause", "Remedy"],
    trouble: [
      ["Sudden rise in flies", "Door open, air curtain off, waste outside, dirty drain", "Close entry, remove waste daily, clean drain — spray later"],
      ["Drain flies (small flies at drain)", "Breeding in drain biofilm/sludge", "Scrub with drain brush + enzymatic cleaner; fogging will not work"],
      ["Insects/webbing in powder (SPP)", "Old stock, broken FIFO, heat-moisture, open bags", "Separate old material, deep cleaning, watch pheromone trend"],
      ["Cockroaches seen at night", "Motor/panel warmth, water leaks, food crumbs", "Fix leaks, cleaning, gel bait (as per label) — spray spreads them"],
      ["Rat droppings inside", "Gap under pipe/door, grass/waste outside", "Seal the gap (proofing), clear outside, more monitoring, inform QA"],
      ["Low ILT count but insects visible", "Old tube (UV finished), ILT at wrong place/height", "Change tube at 12 months, correct place and height"],
      ["Bait not being taken", "Station in wrong place, plenty of food nearby, old bait", "Flush to wall, remove food, place fresh bait"],
      ["Insects again and again at one spot", "Hidden source — false ceiling, under machine, dead space", "Deep inspection with torch, open and clean, keep photo record"],
    ],
    safetyTitle: "Safety — Never Compromise with Chemicals",
    safety: [
      "Chemical only as per label, applied by a trained and licensed person — never increase the dose yourself.",
      "No spray in high-risk/food-contact areas; remove or cover product and packing first.",
      "Wear PPE (gloves, mask, goggles); chemical store separate and locked, with labels.",
      "Record every treatment: date, place, chemical, dose, applicator — audit asks for exactly this.",
    ],
  },
};

const Card = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl shadow-sm mb-4 sm:mb-5 w-full max-w-full min-w-0 overflow-hidden box-border">
    <div className="bg-gradient-to-r from-emerald-700 to-emerald-500 p-3 sm:p-5">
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

export function PestAtAGlance({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <div className="w-full max-w-full min-w-0">
      <Card title={t.glanceTitle}>
        <p className="mb-3 break-words">{t.glanceCaption}</p>
        <div className="space-y-2" role="img" aria-label={t.glanceTitle}>
          {t.zones.map((z, i) => (
            <div key={z.name} className={`border-2 rounded-xl px-3 py-2 sm:px-4 sm:py-3 ${z.color}`} style={{ marginLeft: `${i * 4}%`, marginRight: `${i * 4}%` }}>
              <div className="font-bold text-[13px] sm:text-[15px] break-words">{z.name}</div>
              <div className="text-xs sm:text-sm break-words">{z.note}</div>
            </div>
          ))}
        </div>
        <h3 className="font-bold text-emerald-900 mt-5 mb-2 text-sm sm:text-lg break-words">{t.pyramidTitle}</h3>
        <div className="space-y-1.5">
          {t.pyramid.map((p, i) => (
            <div key={p} className="bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 text-xs sm:text-sm break-words" style={{ marginLeft: `${i * 3}%`, marginRight: `${i * 3}%` }}>
              {p}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5 min-w-0">
          <div className="min-w-0">
            <h3 className="font-bold text-emerald-900 mb-2 text-sm sm:text-base break-words">{t.iltTitle}</h3>
            <svg viewBox="0 0 300 170" className="w-full max-w-full h-auto rounded-xl border border-gray-200 bg-slate-50" role="img" aria-label={t.iltTitle}>
              <rect x="20" y="140" width="260" height="6" fill="#94a3b8" />
              <rect x="110" y="35" width="80" height="55" rx="6" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2" />
              <line x1="122" y1="48" x2="178" y2="48" stroke="#eab308" strokeWidth="5" />
              <line x1="122" y1="62" x2="178" y2="62" stroke="#eab308" strokeWidth="5" />
              <rect x="118" y="76" width="64" height="9" fill="#fde68a" stroke="#ca8a04" />
              <line x1="150" y1="90" x2="150" y2="140" stroke="#64748b" strokeDasharray="4 3" />
              <text x="158" y="120" fontSize="11" fill="#334155">1.5–2 m</text>
              <text x="150" y="28" fontSize="12" fontWeight="bold" textAnchor="middle" fill="#854d0e">ILT</text>
              <text x="150" y="162" fontSize="11" textAnchor="middle" fill="#334155">floor</text>
            </svg>
            <ul className="list-disc pl-5 space-y-1 mt-2 text-xs sm:text-sm">
              {t.ilt.map((x) => <li key={x} className="break-words">{x}</li>)}
            </ul>
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-emerald-900 mb-2 text-sm sm:text-base break-words">{t.baitTitle}</h3>
            <svg viewBox="0 0 300 170" className="w-full max-w-full h-auto rounded-xl border border-gray-200 bg-slate-50" role="img" aria-label={t.baitTitle}>
              <rect x="15" y="15" width="14" height="140" fill="#cbd5e1" />
              <text x="22" y="165" fontSize="11" textAnchor="middle" fill="#334155">wall</text>
              <rect x="29" y="95" width="150" height="48" rx="8" fill="#1f2937" />
              <circle cx="52" cy="119" r="13" fill="#f8fafc" />
              <circle cx="156" cy="119" r="13" fill="#f8fafc" />
              <rect x="82" y="108" width="44" height="22" rx="4" fill="#f59e0b" />
              <text x="104" y="123" fontSize="10" fontWeight="bold" textAnchor="middle" fill="#451a03">BAIT</text>
              <rect x="88" y="82" width="32" height="13" rx="3" fill="#475569" />
              <text x="104" y="75" fontSize="11" textAnchor="middle" fill="#334155">lock + number</text>
              <text x="104" y="162" fontSize="11" textAnchor="middle" fill="#334155">flush to wall</text>
            </svg>
            <ul className="list-disc pl-5 space-y-1 mt-2 text-xs sm:text-sm">
              {t.bait.map((x) => <li key={x} className="break-words">{x}</li>)}
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}

export function PestChecklistTopic({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <Card title={t.checkTitle}>
      <p className="mb-2 break-words">{t.checkIntro}</p>
      <h3 className="font-bold text-emerald-900 mt-4 mb-1 text-sm sm:text-lg break-words">{t.dailyTitle}</h3>
      <Table head={t.checkHead} rows={t.checks} />
      <h3 className="font-bold text-emerald-900 mt-5 mb-1 text-sm sm:text-lg break-words">{t.threshTitle}</h3>
      <Table head={t.threshHead} rows={t.thresh} />
      <p className="text-xs sm:text-sm bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 break-words">{t.threshNote}</p>
    </Card>
  );
}

export function PestTroubleshootingTopic({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <Card title={t.troubleTitle}>
      <p className="mb-2 break-words">{t.troubleIntro}</p>
      <Table head={t.troubleHead} rows={t.trouble} />
      <h3 className="font-bold text-emerald-900 mt-5 mb-2 text-sm sm:text-lg break-words">{t.safetyTitle}</h3>
      <ul className="list-disc pl-5 space-y-1.5">
        {t.safety.map((x) => <li key={x} className="break-words">{x}</li>)}
      </ul>
    </Card>
  );
}
