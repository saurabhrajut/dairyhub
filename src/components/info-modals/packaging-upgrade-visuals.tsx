"use client";

// Packaging Testing upgrade (2026-12-21): at-a-glance barrier comparison,
// labelled pouch-laminate layers, seal pass/fail visual, and two new
// practical topics — QC Checklist & Thresholds (with worked calculations)
// and Troubleshooting. Every number is identical in English and Hinglish;
// only the explanation language changes with the global language toggle.
// Values are typical starting points — the film supplier specification,
// validated plant specification and audit requirement stay final.

type Lang = "hi" | "en";

const L = {
  hi: {
    glanceTitle: "Ek Nazar Mein — Barrier Matlab Shelf Life",
    glanceCaption:
      "Oxygen aur nami (moisture) hi doodh ko kharab karte hain. Barrier jitna mazboot, shelf life utni lambi — lekin cost bhi utni zyada. Neeche ke number dono language me same hain; ye typical tulna hai, film supplier ki specification hi final hai.",
    barriers: [
      { name: "LDPE Pouch (Pasteurized Doodh)", o2: "Oxygen: Zyada aata hai", h2o: "Nami: Medium", life: "Shelf life: 2–4 din (fridge)", color: "bg-sky-100 border-sky-300 text-sky-900", bar: "w-[85%]", barColor: "bg-sky-500" },
      { name: "3-Layer Laminate (PET/PE ya BOPP/PE)", o2: "Oxygen: Kam aata hai", h2o: "Nami: Kam", life: "Shelf life: hafte–mahine (product par nirbhar)", color: "bg-emerald-100 border-emerald-300 text-emerald-900", bar: "w-[40%]", barColor: "bg-emerald-500" },
      { name: "Aseptic Carton (UHT Doodh)", o2: "Oxygen: Bahut kam (aluminium layer)", h2o: "Nami: Bahut kam", life: "Shelf life: 6–12 mahine (bina fridge)", color: "bg-violet-100 border-violet-300 text-violet-900", bar: "w-[10%]", barColor: "bg-violet-500" },
    ],
    barLabel: "Oxygen andar aane ki raftaar (kam = behtar)",
    layersTitle: "Pouch Laminate ki Paratein — Har Parat ka Kaam",
    layers: [
      "Bahar wali parat (PET/BOPP): print, chamak aur mazbooti — kharoch se bachati hai",
      "Beech wali parat (aluminium foil / EVOH, agar ho): oxygen aur roshni ka asal barrier",
      "Andar wali parat (LDPE/LLDPE): doodh se seedha sampark + garam seal (heat seal) yahi banti hai",
      "Paratein chipkane wala adhesive food-grade hona chahiye — delamination (parat alag hona) matlab reject",
    ],
    sealTitle: "Seal Check — Pass vs Fail Ek Nazar Mein",
    sealPass: "PASS: Seal poori chaudi, barabar, koi channel/wrinkle nahi, dabane par leak nahi",
    sealFail: "FAIL: Patli seal, beech me doodh/fat fasa, jhurri (wrinkle) ya jala hua kinara — leak pakka",
    sealNote: "Seal ki taakat sirf garam karne se nahi aati — temperature, dabav (pressure) aur samay (dwell time) teeno ka balance chahiye. Zyada garam = film jalegi, kam garam = seal khulegi.",
    checkTitle: "QC Checklist aur Thresholds — Kab Pass, Kab Roko",
    checkCaption:
      "Neeche ki jaanch typical hai — apne plant ki validated specification aur supplier COA hi final hai. Ek bhi critical fail ho to line roko, pehle kaaran pakdo, phir chalao.",
    checkRows: [
      ["Har roll / har lot aane par", "COA check, film thickness (micron), chaudaai, print aur batch code"],
      ["Line shuru hone par", "Pehle 10 pouch — seal, wazan (net weight), date/batch coding saaf hai ya nahi"],
      ["Har ghante (running line)", "Seal visual + dabav leak test, wazan sample, coding check"],
      ["Har shift", "Drop test sample, seal peel/strength sample, ginti (count) aur wastage record"],
      ["Hafta / Mahina", "Supplier trend review — thickness, seal fail, leak complaint ka graph"],
    ],
    thresholdRows: [
      ["Film thickness", "Specification se bahar = roll reject / supplier ko wapas"],
      ["Seal leak (dabav test)", "1 bhi leak = line roko, seal setting check karo"],
      ["Net weight", "Ghoshit wazan se kam = pack reject, filler setting sahi karo"],
      ["Date/batch coding", "Padha na jaye ya galat date = poora batch hold"],
      ["Delamination / print smudge", "Parat alag ya syahi faili = lot hold, supplier ko batao"],
    ],
    calcTitle: "Worked Calculations — Film ka Hisaab",
    calcs: [
      "GSM = Thickness (micron) × Density. LDPE film 50 micron, density 0.92 → GSM = 50 × 0.92 = 46 GSM",
      "Roll ki lambai = Roll wazan (gram) ÷ (GSM × Chaudaai metre me). 25 kg roll, 46 GSM, chaudaai 0.65 m → 25000 ÷ (46 × 0.65) = 836 metre",
      "Ek roll se pouch = Lambai ÷ Ek pouch ki cut lambai. Cut lambai 0.18 m → 836 ÷ 0.18 ≈ 4645 pouch (wastage alag se ghatao)",
      "Wastage % = (Kharab pouch ÷ Kul pouch) × 100. Wastage badhe to pehle seal aur film quality dekho, machine baad me",
    ],
    troubleTitle: "Troubleshooting — 8 Aam Problems, Kaaran aur Upaay",
    troubles: [
      ["Seal leak ho raha hai", "Seal area me doodh/fat, kam temperature ya kam dabav — seal jaws saaf karo, temperature/dwell ek-ek karke badhao"],
      ["Pouch phat raha hai (burst)", "Film patli ya kamzor, zyada bhara pouch, girne ki unchai zyada — thickness check, fill volume aur handling dekho"],
      ["Seal jal raha hai / kinara sikud raha hai", "Temperature zyada ya dwell lamba — setting ghatao, film ka seal range supplier se confirm karo"],
      ["Print smudge / syahi fail rahi hai", "Film surface treatment (corona) kamzor ya syahi cure nahi — supplier COA aur storage nami check karo"],
      ["Paratein alag ho rahi hain (delamination)", "Adhesive kamzor ya purana stock — lot hold karo, shelf life aur storage temperature dekho"],
      ["Pouch me hawa zyada / phula hua pack", "Filling me hawa ghus rahi hai ya microbial gas — filler setting aur product micro dono check karo"],
      ["Coding mit rahi hai / padhi nahi jaati", "Ink aur film surface match nahi, ya coder setting — test print har shift ki shuruaat me lo"],
      ["Wazan kam-zyada ho raha hai", "Filler valve, foam ya temperature se volume badalna — pehle foam aur valve timing dekho"],
    ],
    safetyTitle: "Safety aur Record",
    safety: [
      "Seal jaws garam hote hain — haath lagane se pehle machine band aur thanda hone do",
      "Film roll bhaari hota hai — sahi lifting, trolley ka upyog, pair par girne se bachao",
      "Har lot ka COA, jaanch record aur reject ka kaaran likho — audit me yahi sabse pehle manga jata hai",
      "Food-contact film sirf food-grade supplier se lo; recycled plastic doodh ke seedhe sampark me nahi",
    ],
  },
  en: {
    glanceTitle: "At a Glance — Barrier Means Shelf Life",
    glanceCaption:
      "Oxygen and moisture are what spoil milk. The stronger the barrier, the longer the shelf life — and the higher the cost. The numbers below are identical in both languages; this is a typical comparison and the film supplier specification stays final.",
    barriers: [
      { name: "LDPE Pouch (Pasteurized Milk)", o2: "Oxygen: Passes easily", h2o: "Moisture: Medium", life: "Shelf life: 2–4 days (refrigerated)", color: "bg-sky-100 border-sky-300 text-sky-900", bar: "w-[85%]", barColor: "bg-sky-500" },
      { name: "3-Layer Laminate (PET/PE or BOPP/PE)", o2: "Oxygen: Low passage", h2o: "Moisture: Low", life: "Shelf life: weeks–months (product dependent)", color: "bg-emerald-100 border-emerald-300 text-emerald-900", bar: "w-[40%]", barColor: "bg-emerald-500" },
      { name: "Aseptic Carton (UHT Milk)", o2: "Oxygen: Very low (aluminium layer)", h2o: "Moisture: Very low", life: "Shelf life: 6–12 months (ambient)", color: "bg-violet-100 border-violet-300 text-violet-900", bar: "w-[10%]", barColor: "bg-violet-500" },
    ],
    barLabel: "Rate of oxygen entry (lower = better)",
    layersTitle: "Pouch Laminate Layers — What Each Layer Does",
    layers: [
      "Outer layer (PET/BOPP): print, gloss and strength — protects against scratches",
      "Middle layer (aluminium foil / EVOH, if present): the real oxygen and light barrier",
      "Inner layer (LDPE/LLDPE): direct milk contact + the heat seal is formed here",
      "The adhesive bonding the layers must be food-grade — delamination (layers separating) means reject",
    ],
    sealTitle: "Seal Check — Pass vs Fail at a Glance",
    sealPass: "PASS: Seal full width, even, no channel/wrinkle, no leak on squeezing",
    sealFail: "FAIL: Thin seal, milk/fat trapped inside, wrinkle or burnt edge — leak is certain",
    sealNote: "Seal strength does not come from heat alone — temperature, pressure and dwell time must balance. Too hot = film burns, too cool = seal opens.",
    checkTitle: "QC Checklist and Thresholds — When to Pass, When to Stop",
    checkCaption:
      "The checks below are typical — your plant's validated specification and the supplier COA stay final. Even one critical failure means stop the line, find the cause first, then restart.",
    checkRows: [
      ["Every roll / every lot received", "COA check, film thickness (micron), width, print and batch code"],
      ["At line start-up", "First 10 pouches — seal, net weight, date/batch coding legible or not"],
      ["Every hour (running line)", "Seal visual + squeeze leak test, weight sample, coding check"],
      ["Every shift", "Drop test sample, seal peel/strength sample, count and wastage record"],
      ["Weekly / Monthly", "Supplier trend review — thickness, seal failures, leak complaints graph"],
    ],
    thresholdRows: [
      ["Film thickness", "Outside specification = roll reject / return to supplier"],
      ["Seal leak (squeeze test)", "Even 1 leak = stop the line, check seal settings"],
      ["Net weight", "Below declared weight = pack reject, correct the filler setting"],
      ["Date/batch coding", "Illegible or wrong date = hold the whole batch"],
      ["Delamination / print smudge", "Layers separating or ink spreading = hold the lot, inform supplier"],
    ],
    calcTitle: "Worked Calculations — Film Arithmetic",
    calcs: [
      "GSM = Thickness (micron) × Density. LDPE film 50 micron, density 0.92 → GSM = 50 × 0.92 = 46 GSM",
      "Roll length = Roll weight (gram) ÷ (GSM × Width in metres). 25 kg roll, 46 GSM, width 0.65 m → 25000 ÷ (46 × 0.65) = 836 metres",
      "Pouches per roll = Length ÷ Cut length per pouch. Cut length 0.18 m → 836 ÷ 0.18 ≈ 4645 pouches (deduct wastage separately)",
      "Wastage % = (Rejected pouches ÷ Total pouches) × 100. If wastage rises, check seal and film quality first, machine later",
    ],
    troubleTitle: "Troubleshooting — 8 Common Problems, Causes and Fixes",
    troubles: [
      ["Seal is leaking", "Milk/fat in seal area, low temperature or low pressure — clean seal jaws, raise temperature/dwell one at a time"],
      ["Pouch bursting", "Film thin or weak, overfilled pouch, excessive drop height — check thickness, fill volume and handling"],
      ["Seal burning / edge shrinking", "Temperature too high or dwell too long — reduce settings, confirm film seal range with supplier"],
      ["Print smudging / ink spreading", "Weak film surface treatment (corona) or uncured ink — check supplier COA and storage humidity"],
      ["Layers separating (delamination)", "Weak adhesive or old stock — hold the lot, check shelf life and storage temperature"],
      ["Excess air / swollen pack", "Air entering during filling or microbial gas — check filler setting and product microbiology both"],
      ["Coding fading / illegible", "Ink and film surface mismatch, or coder setting — take a test print at every shift start"],
      ["Weight varying", "Filler valve, foam, or volume change with temperature — check foam and valve timing first"],
    ],
    safetyTitle: "Safety and Records",
    safety: [
      "Seal jaws are hot — switch off and let the machine cool before touching",
      "Film rolls are heavy — lift correctly, use a trolley, protect feet from falling rolls",
      "Record every lot COA, inspection result and rejection reason — audits ask for this first",
      "Take food-contact film only from a food-grade supplier; recycled plastic must not touch milk directly",
    ],
  },
} as const;

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white border border-gray-200 rounded-2xl shadow-sm mb-6 overflow-hidden w-full min-w-0">
      <div className="bg-gradient-to-br from-slate-50 to-gray-100 px-4 sm:px-5 py-3 border-b border-gray-200">
        <h2 className="text-base sm:text-lg font-bold text-slate-800 leading-snug break-words">{title}</h2>
      </div>
      <div className="p-4 sm:p-6 text-gray-700 text-sm sm:text-base leading-relaxed break-words min-w-0">
        <div className="space-y-4 min-w-0">{children}</div>
      </div>
    </section>
  );
}

function Rows({ rows }: { rows: readonly (readonly string[])[] }) {
  return (
    <div className="overflow-x-auto w-full min-w-0">
      <table className="w-full text-sm border-collapse min-w-0">
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 ? "bg-slate-50" : "bg-white"}>
              <td className="border border-gray-200 px-3 py-2 font-semibold text-slate-800 break-words align-top">{r[0]}</td>
              <td className="border border-gray-200 px-3 py-2 break-words align-top">{r[1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PackagingAtAGlance({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <div className="w-full min-w-0">
      <Card title={t.glanceTitle}>
        <p>{t.glanceCaption}</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 min-w-0">
          {t.barriers.map((b) => (
            <div key={b.name} className={`rounded-xl border p-3 min-w-0 break-words ${b.color}`}>
              <p className="font-bold text-sm">{b.name}</p>
              <p className="text-xs mt-1">{b.o2}</p>
              <p className="text-xs">{b.h2o}</p>
              <p className="text-xs font-semibold mt-1">{b.life}</p>
              <div className="mt-2 h-2 rounded-full bg-white/70 overflow-hidden">
                <div className={`h-full rounded-full ${b.bar} ${b.barColor}`} />
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500">{t.barLabel}</p>
      </Card>

      <Card title={t.layersTitle}>
        <svg viewBox="0 0 640 190" className="w-full h-auto min-w-0" role="img" aria-label={t.layersTitle}>
          <rect x="40" y="25" width="380" height="34" rx="6" fill="#c7d2fe" stroke="#6366f1" />
          <rect x="40" y="65" width="380" height="34" rx="6" fill="#e5e7eb" stroke="#9ca3af" />
          <rect x="40" y="105" width="380" height="34" rx="6" fill="#bbf7d0" stroke="#22c55e" />
          <text x="55" y="47" fontSize="15" fontWeight="700" fill="#3730a3">PET / BOPP</text>
          <text x="55" y="87" fontSize="15" fontWeight="700" fill="#374151">Aluminium / EVOH</text>
          <text x="55" y="127" fontSize="15" fontWeight="700" fill="#166534">LDPE / LLDPE</text>
          <text x="440" y="47" fontSize="13" fill="#334155">Print + Strength</text>
          <text x="440" y="87" fontSize="13" fill="#334155">Oxygen Barrier</text>
          <text x="440" y="127" fontSize="13" fill="#334155">Seal + Milk Contact</text>
          <text x="40" y="170" fontSize="13" fill="#64748b">Outside ↑                                    ↓ Milk side</text>
        </svg>
        <ul className="space-y-2">
          {t.layers.map((x) => (
            <li key={x} className="flex gap-2 min-w-0"><span className="shrink-0">▸</span><span className="min-w-0 break-words">{x}</span></li>
          ))}
        </ul>
      </Card>

      <Card title={t.sealTitle}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 min-w-0 break-words">
            <svg viewBox="0 0 200 120" className="w-full h-auto" role="img" aria-label="Seal pass">
              <rect x="45" y="15" width="110" height="18" rx="3" fill="#22c55e" />
              <path d="M45 33 L155 33 L145 105 L55 105 Z" fill="#dbeafe" stroke="#3b82f6" />
              <text x="100" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">SEAL</text>
            </svg>
            <p className="text-sm font-semibold text-emerald-900 mt-2">{t.sealPass}</p>
          </div>
          <div className="rounded-xl border border-red-300 bg-red-50 p-3 min-w-0 break-words">
            <svg viewBox="0 0 200 120" className="w-full h-auto" role="img" aria-label="Seal fail">
              <rect x="45" y="15" width="110" height="10" rx="3" fill="#ef4444" />
              <path d="M45 25 L155 25 L145 105 L55 105 Z" fill="#fee2e2" stroke="#ef4444" />
              <path d="M95 25 q5 25 -3 45" stroke="#dc2626" strokeWidth="4" fill="none" />
              <text x="100" y="23" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">LEAK</text>
            </svg>
            <p className="text-sm font-semibold text-red-900 mt-2">{t.sealFail}</p>
          </div>
        </div>
        <p>{t.sealNote}</p>
      </Card>
    </div>
  );
}

export function PackagingChecklistTopic({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <div className="w-full min-w-0">
      <Card title={t.checkTitle}>
        <p>{t.checkCaption}</p>
        <Rows rows={t.checkRows} />
        <Rows rows={t.thresholdRows} />
      </Card>
      <Card title={t.calcTitle}>
        <ul className="space-y-2">
          {t.calcs.map((x) => (
            <li key={x} className="flex gap-2 min-w-0"><span className="shrink-0">▸</span><span className="min-w-0 break-words">{x}</span></li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

export function PackagingTroubleshootingTopic({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <div className="w-full min-w-0">
      <Card title={t.troubleTitle}>
        <Rows rows={t.troubles} />
      </Card>
      <Card title={t.safetyTitle}>
        <ul className="space-y-2">
          {t.safety.map((x) => (
            <li key={x} className="flex gap-2 min-w-0"><span className="shrink-0">▸</span><span className="min-w-0 break-words">{x}</span></li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

// ── Deep Science (long detailed, scientific manner) ──────────────────────
const DEEP = {
  hi: {
    title: "Packaging Deep Science — Polymer se Shelf Life tak",
    intro: "Packaging sirf dabba ya pouch nahi hai — ye ek engineered barrier system hai. Doodh ke andar paani, fat, protein, enzymes aur microbes hain; bahar oxygen, nami, roshni, garmi aur dhakka (mechanical stress) hai. Packaging ka kaam in dono ke beech ki ladai ko product ki shelf life tak jeetna hai. Neeche har cheez scientific basis par hai, number dono language me same hain.",
    sections: [
      ["1. Polymer Science — Film Banti Kaise Hai", [
        "LDPE, LLDPE, HDPE, PP, PET — ye sab lambe chain wale molecules (polymer) hain. Chain jitni seedhi aur ghani pack hogi (crystallinity zyada), film utni sakht aur barrier utna behtar; chain me shakhaein (branching) zyada hongi to film naram aur seal aasan hogi. LDPE me branching zyada hai isliye seal aasan, lekin oxygen zyada guzarta hai. HDPE me chain seedhi hai isliye bottle sakht banti hai.",
        "Glass Transition Temperature (Tg) wo temperature hai jiske neeche polymer sakht (glassy) aur upar naram (rubbery) ho jata hai. Seal karte samay andar wali PE parat ko uske melting point ke paas le jaya jata hai taaki dono taraf ki chain ek dusre me ghul-mil (interdiffusion) jayein — thanda hone par wahi ek mazboot seal ban jati hai. Yahi wajah hai ki seal ke liye temperature, dabav aur samay teeno chahiye.",
        "Orientation (film ko kheenchna — BOPP, BOPET) chain ko ek disha me align kar deta hai, isse taakat, chamak aur barrier teeno badhte hain, lekin aisi film khud seal nahi hoti — isliye uske neeche PE ki seal parat jodni padti hai. Laminate ka poora khel yahi hai: har parat wo kaam kare jisme wo sabse achhi hai.",
      ]],
      ["2. Barrier Physics — Oxygen aur Nami Kaise Ghuste Hain", [
        "Gas film ke paar teen step me jati hai: pehle film ki satah par ghulti hai (sorption), phir andar failti hai (diffusion), phir dusri taraf nikalti hai (desorption). Ise Fick ka niyam kehte hain — pravah (flux) concentration ke antar aur film ki motai par nirbhar hai: motai dugni to pravah lagbhag aadha.",
        "OTR (Oxygen Transmission Rate) batata hai ek din me ek varg metre film se kitni oxygen guzregi; WVTR yahi baat nami (water vapour) ke liye batata hai. Dono number temperature aur nami ke saath badhte hain — garam godam me rakha pack fridge wale pack se jaldi kharab hoga, chahe film wahi ho.",
        "Aluminium foil lagbhag poora barrier hai kyunki wo metal hai, polymer nahi — gas usme ghul hi nahi sakti. EVOH bhi behtareen oxygen barrier hai lekin nami se kamzor pad jata hai, isliye use do PE paraton ke beech sandwich karke rakha jata hai. Roshni (light) bhi ek dushman hai: UV aur visible light doodh ke fat ko oxidize karke off-flavour (sunlight flavour) banati hai, isliye safed/opaque film ya carton kaam aata hai.",
      ]],
      ["3. Seal Science — Leak Kahan se Aata Hai", [
        "Seal ki taakat teen cheezon se banti hai: temperature (chain ghulne ke liye), dabav (dono satah chipkane ke liye) aur dwell time (ghulne ka samay). Ek bhi kam ho to seal dikhegi sahi lekin kheenchne par khul jayegi (peel failure). Zyada garam ho to film patli hokar jalegi aur kinare se phategi.",
        "Seal area me doodh, fat ya paani fas jaye to chain mil hi nahi pati — beech me ek patla channel reh jata hai jisse hawa aur microbes andar ghus sakte hain. Isi liye filling ke samay splash control aur seal jaw ki safai sabse zaroori hai. Hot-tack seal ki wo taakat hai jo garam hote hue hi pack ka wazan sambhale — liquid filling me ye khaas zaroori hai.",
        "Seal test ke tareeke: dabav (squeeze) test roz ke liye, peel/strength test taakat napne ke liye, dye penetration test bareek channel pakadne ke liye, aur vacuum/bubble test leak ki jagah dikhane ke liye. Ek test sab nahi batata — isliye checklist me kai test rakhe gaye hain.",
      ]],
      ["4. Migration aur Food Safety — Film se Doodh me Kya Ja Sakta Hai", [
        "Plastic se kuch chhote molecules (monomer, additive, syahi ke hisse) doodh me ja sakte hain — ise migration kehte hain. Fat wala doodh iske liye zyada sensitive hai kyunki fat in molecules ko kheenchta hai. Isi liye food-contact parat sirf food-grade honi chahiye aur overall migration aur specific migration ki jaanch niyam ke hisab se hoti hai.",
        "Syahi (ink) kabhi doodh ke seedhe sampark me nahi aani chahiye — print bahar wali parat par hota hai aur beech ki parat use rokti hai. Recycled plastic doodh ke seedhe sampark me isliye nahi lagaya jata kyunki uski purani history aur contamination ka pata nahi hota. Supplier ka food-grade certificate aur COA har lot ke saath isiliye manga jata hai.",
      ]],
      ["5. Shelf Life ki Science — Pack Kab Tak Chalega", [
        "Shelf life teen ghadiyon ki race hai: microbial growth, chemical oxidation aur physical badlav (fat alag hona, rang, swad). Jo ghadi pehle khatm ho, wahi shelf life hai. Pasteurized doodh me microbial ghadi sabse tez hai isliye 2–4 din; UHT aseptic me microbes khatm aur barrier mazboot hai isliye 6–12 mahine.",
        "Temperature ka asar Arrhenius niyam se samjha jata hai — aam taur par har 10 °C garmi badhne par kharab hone ki raftaar lagbhag dugni ho jati hai (Q10 ≈ 2). Isi liye cold chain ka ek din ka break kai din ki shelf life kha jata hai. Pack par likhi expiry date tabhi sahi hai jab storage condition bhi waisi hi rakhi jaye jaisi label par likhi hai.",
        "MAP (Modified Atmosphere Packaging) me pack ke andar ki hawa badal di jati hai — oxygen kam, nitrogen/carbon dioxide zyada — taaki microbes aur oxidation dono dheere ho jayein. Paneer, cheese aur shrikhand jaise product me ye khaas kaam aata hai, lekin seal leak ho to MAP ka fayda khatm ho jata hai.",
      ]],
      ["6. Statistical QC — Sample se Poora Lot Kaise Judge Karein", [
        "Har pouch khol kar test nahi ho sakta, isliye sample liya jata hai. Sampling ka matlab hai: sahi sample = sahi faisla. Sample line ke alag-alag samay se lo, sirf shuruaat se nahi, warna beech ki gadbad pakad me nahi aayegi.",
        "Thickness, wazan aur seal strength jaise number ke liye average ke saath variation (range) bhi dekho — average sahi lekin variation zyada matlab process control me nahi hai. Trend graph sabse sasta aur sabse taakatwar tool hai: number dheere-dheere bigad raha ho to fail hone se pehle hi pakad me aa jata hai.",
        "Reject ka kaaran likhna data hai, shikayat nahi. Kaaran ke hisab se ginti (Pareto) karne se pata chalta hai sabse bada dushman kaun hai — aksar 2–3 kaaran hi 80% reject banate hain. Pehle unhi ko theek karo.",
      ]],
    ] as [string, string[]][],
  },
  en: {
    title: "Packaging Deep Science — From Polymer to Shelf Life",
    intro: "Packaging is not just a pouch or carton — it is an engineered barrier system. Inside the milk are water, fat, protein, enzymes and microbes; outside are oxygen, moisture, light, heat and mechanical stress. Packaging must win this battle for the product's whole shelf life. Everything below is on a scientific basis, with identical numbers in both languages.",
    sections: [
      ["1. Polymer Science — How Film Is Made", [
        "LDPE, LLDPE, HDPE, PP and PET are all long-chain molecules (polymers). The straighter and more densely packed the chains (higher crystallinity), the stiffer the film and the better the barrier; more branching makes film softer and easier to seal. LDPE has more branching, so it seals easily but lets more oxygen through. HDPE chains are straight, which is why bottles are rigid.",
        "Glass Transition Temperature (Tg) is where a polymer turns from hard (glassy) to soft (rubbery). During sealing, the inner PE layer is taken near its melting point so chains from both sides interdiffuse; on cooling, that becomes one strong seal. This is why sealing needs temperature, pressure and time together.",
        "Orientation (stretching film — BOPP, BOPET) aligns chains in one direction, raising strength, gloss and barrier, but such film cannot seal itself — a PE seal layer must be added below it. That is the whole laminate game: each layer does the job it is best at.",
      ]],
      ["2. Barrier Physics — How Oxygen and Moisture Get In", [
        "Gas crosses film in three steps: it dissolves at the surface (sorption), spreads through the inside (diffusion), then exits the other side (desorption). This is Fick's law — flux depends on the concentration difference and film thickness: double the thickness, roughly half the flux.",
        "OTR (Oxygen Transmission Rate) tells how much oxygen crosses one square metre of film in a day; WVTR does the same for water vapour. Both rise with temperature and humidity — a pack in a hot godown spoils faster than one in a fridge, even with the same film.",
        "Aluminium foil is almost a complete barrier because it is metal, not polymer — gas cannot dissolve in it. EVOH is also an excellent oxygen barrier but weakens with moisture, so it is sandwiched between two PE layers. Light is another enemy: UV and visible light oxidize milk fat into off-flavour (sunlight flavour), which is why white/opaque film or cartons help.",
      ]],
      ["3. Seal Science — Where Leaks Come From", [
        "Seal strength comes from three things: temperature (for chains to melt), pressure (to press surfaces together) and dwell time (time to interdiffuse). If any one is low, the seal looks fine but opens on pulling (peel failure). Too hot, and the film thins, burns and tears at the edge.",
        "If milk, fat or water is trapped in the seal area, chains never meet — a thin channel remains through which air and microbes can enter. That is why splash control during filling and seal-jaw cleaning matter most. Hot-tack is the seal strength that holds the pack's weight while still hot — critical in liquid filling.",
        "Seal test methods: squeeze test for daily checks, peel/strength test to measure strength, dye penetration to catch fine channels, and vacuum/bubble test to show the leak location. No single test tells everything — hence several tests in the checklist.",
      ]],
      ["4. Migration and Food Safety — What Can Move From Film to Milk", [
        "Small molecules from plastic (monomers, additives, ink components) can move into milk — this is migration. Fatty milk is more sensitive because fat attracts these molecules. Hence the food-contact layer must be food-grade, with overall and specific migration tested as per regulation.",
        "Ink must never touch milk directly — print sits on the outer layer and the middle layer blocks it. Recycled plastic is not used in direct milk contact because its past history and contamination are unknown. That is why the supplier's food-grade certificate and COA are demanded with every lot.",
      ]],
      ["5. Shelf-Life Science — How Long Will the Pack Last", [
        "Shelf life is a race of three clocks: microbial growth, chemical oxidation and physical change (fat separation, colour, taste). Whichever clock ends first is the shelf life. In pasteurized milk the microbial clock is fastest, hence 2–4 days; in UHT aseptic, microbes are eliminated and barrier is strong, hence 6–12 months.",
        "Temperature effect follows the Arrhenius rule — roughly, every 10 °C rise doubles the spoilage rate (Q10 ≈ 2). That is why one day's cold-chain break eats several days of shelf life. The printed expiry date is valid only if storage matches what the label states.",
        "In MAP (Modified Atmosphere Packaging) the air inside the pack is changed — less oxygen, more nitrogen/carbon dioxide — slowing both microbes and oxidation. It is especially useful for paneer, cheese and shrikhand, but a seal leak destroys the MAP benefit.",
      ]],
      ["6. Statistical QC — Judging a Lot From a Sample", [
        "Every pouch cannot be opened and tested, so a sample is taken. Sampling means: right sample = right decision. Take samples from different times on the line, not only the start, or mid-run faults will escape.",
        "For numbers like thickness, weight and seal strength, watch variation (range) along with the average — a correct average with high variation means the process is not in control. A trend graph is the cheapest and strongest tool: a slowly worsening number is caught before it fails.",
        "Recording rejection reasons is data, not complaint. Counting by cause (Pareto) shows the biggest enemy — often just 2–3 causes make 80% of rejections. Fix those first.",
      ]],
    ] as [string, string[]][],
  },
} as const;

export function PackagingDeepScienceTopic({ lang }: { lang: Lang }) {
  const t = DEEP[lang];
  return (
    <div className="w-full min-w-0">
      <Card title={t.title}>
        <p>{t.intro}</p>
      </Card>
      {t.sections.map(([head, paras]) => (
        <Card key={head} title={head}>
          {paras.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </Card>
      ))}
    </div>
  );
}
