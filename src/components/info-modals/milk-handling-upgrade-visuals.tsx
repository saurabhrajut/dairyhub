"use client";

// Milk Handling upgrade visuals + practical topics (English + Hinglish, same numbers)
// Numbers below are typical teaching ranges/examples, not regulation limits.
// The plant's validated SOP and customer/regulatory specification are final.

const T = {
  en: {
    journey: "Cold Chain at a Glance — Farm to Processing",
    journeySub: "Milk leaves the udder near 37 °C. Quality is protected by removing heat fast, then never letting the cold chain break.",
    steps: [
      ["Milking", "≈37 °C", "Clean udder, foremilk check"],
      ["Chill fast", "≤4 °C target", "BMC / plate cooler"],
      ["Tanker", "Cold + sealed", "Insulated, CIP-clean"],
      ["Reception", "Test first", "Temp, smell, acidity, alcohol"],
      ["Silo", "≤4 °C, FEFO", "Agitate gently, use oldest first"],
      ["Process", "No delay", "Pasteurise / process promptly"],
    ],
    danger: "Temperature Danger Zone — Why Every Hour Matters",
    dangerSub: "Illustrative bacterial growth in 6 hours from 10,000 CFU/mL. Exact growth depends on species, lag phase and initial load — the direction never changes: warm milk multiplies fast.",
    bars: [
      ["4 °C", "≈10,000–20,000", 8, "#0284c7"],
      ["10 °C", "≈40,000–160,000", 28, "#0891b2"],
      ["20 °C", "≈640,000–10 million", 62, "#d97706"],
      ["30 °C", "10 million+", 100, "#dc2626"],
    ] as [string, string, number, string][],
    diagrams: "Labelled Diagrams — BMC · Tanker · Silo · Reception Decision",
    cards: [
      ["Bulk Milk Cooler (BMC)", "Agitator + cooling jacket + temperature display. Chill to ≤4 °C, avoid freezing on the wall."],
      ["Road Tanker", "Insulated SS barrel, sealed manhole, sample valve. Record loading and arrival temperature."],
      ["Storage Silo", "Insulated, gentle agitation, level + temperature sensors, CIP spray coverage verified."],
      ["Reception Decision", "Accept / Hold for lab / Reject — never mix doubtful milk into a good silo."],
    ],
    decision: "Golden rule: one doubtful can/tanker mixed into a silo can spoil the whole silo. Segregate first, test, then decide.",
  },
  hi: {
    journey: "Cold Chain ek Nazar me — Farm se Processing tak",
    journeySub: "Doodh than se lagbhag 37 °C par nikalta hai. Quality tabhi bachegi jab garmi jaldi nikle aur phir cold chain kabhi toote nahi.",
    steps: [
      ["Milking", "≈37 °C", "Saaf than, foremilk check"],
      ["Jaldi chill", "≤4 °C target", "BMC / plate cooler"],
      ["Tanker", "Thanda + sealed", "Insulated, CIP-saaf"],
      ["Reception", "Pehle test", "Temp, smell, acidity, alcohol"],
      ["Silo", "≤4 °C, FEFO", "Halka agitation, purana pehle use"],
      ["Process", "Der nahi", "Pasteurise / process turant"],
    ],
    danger: "Temperature Danger Zone — Har Ghanta Kyun Bhaari Hai",
    dangerSub: "6 ghante me 10,000 CFU/mL se illustrative bacterial growth. Asli growth species, lag phase aur shuru ke load par nirbhar hai — disha kabhi nahi badalti: garam doodh me bacteria tezi se badhte hain.",
    bars: [
      ["4 °C", "≈10,000–20,000", 8, "#0284c7"],
      ["10 °C", "≈40,000–160,000", 28, "#0891b2"],
      ["20 °C", "≈640,000–10 million", 62, "#d97706"],
      ["30 °C", "10 million+", 100, "#dc2626"],
    ] as [string, string, number, string][],
    diagrams: "Labelled Diagrams — BMC · Tanker · Silo · Reception Decision",
    cards: [
      ["Bulk Milk Cooler (BMC)", "Agitator + cooling jacket + temperature display. ≤4 °C tak chill karo, deewar par freezing na ho."],
      ["Road Tanker", "Insulated SS barrel, sealed manhole, sample valve. Loading aur arrival temperature record karo."],
      ["Storage Silo", "Insulated, halka agitation, level + temperature sensors, CIP spray coverage verified."],
      ["Reception Decision", "Accept / Lab ke liye Hold / Reject — doubtful doodh acche silo me kabhi mat milao."],
    ],
    decision: "Golden rule: ek doubtful can/tanker acche silo me mil gaya to poora silo kharab ho sakta hai. Pehle alag rakho, test karo, phir faisla lo.",
  },
};

export function MilkHandlingHomeVisuals({ lang }: { lang: "hi" | "en" }) {
  const t = T[lang];
  return (
    <div className="space-y-4 min-w-0">
      <div className="bg-white border border-sky-200 rounded-2xl p-3 sm:p-5 shadow-sm overflow-hidden">
        <h3 className="font-bold text-sky-900 text-sm sm:text-base break-words">{t.journey}</h3>
        <p className="text-xs sm:text-sm text-gray-600 mt-1 break-words">{t.journeySub}</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mt-3 min-w-0">
          {t.steps.map(([name, temp, note], i) => (
            <div key={name} className="relative border border-sky-100 bg-sky-50/60 rounded-xl p-2.5 min-w-0 overflow-hidden">
              <p className="text-[10px] font-bold text-sky-600">{i + 1}</p>
              <p className="font-bold text-sky-950 text-xs sm:text-sm break-words">{name}</p>
              <p className="font-semibold text-cyan-700 text-xs break-words">{temp}</p>
              <p className="text-[11px] text-gray-600 break-words">{note}</p>
              {i < 5 && <span className="hidden lg:block absolute -right-1.5 top-1/2 text-sky-500 font-bold">›</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-3 sm:p-5 shadow-sm overflow-hidden">
        <h3 className="font-bold text-gray-900 text-sm sm:text-base break-words">{t.danger}</h3>
        <p className="text-xs sm:text-sm text-gray-600 mt-1 break-words">{t.dangerSub}</p>
        <div className="space-y-2.5 mt-3 min-w-0">
          {t.bars.map(([temp, count, width, color]) => (
            <div key={temp} className="flex items-center gap-2 min-w-0">
              <span className="w-12 shrink-0 text-xs font-bold text-gray-700">{temp}</span>
              <div className="flex-1 min-w-0 bg-slate-100 rounded-full h-5 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${width}%`, backgroundColor: color }} />
              </div>
              <span className="w-32 sm:w-44 shrink-0 text-[11px] sm:text-xs text-gray-600 break-words">{count} CFU/mL</span>
            </div>
          ))}
        </div>
        <p className="text-xs sm:text-sm font-semibold text-amber-900 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2 mt-3 break-words">{t.decision}</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-3 sm:p-5 shadow-sm overflow-hidden">
        <h3 className="font-bold text-gray-900 text-sm sm:text-base break-words">{t.diagrams}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 min-w-0">
          {t.cards.map(([title, body], i) => (
            <div key={title} className="border border-sky-100 bg-sky-50/50 rounded-xl p-3 min-w-0 overflow-hidden">
              <p className="font-semibold text-sky-900 text-xs sm:text-sm break-words">{title}</p>
              <svg viewBox="0 0 260 110" className="w-full h-auto my-1" role="img" aria-label={title}>
                {i === 0 && <g fill="none" stroke="#0369a1" strokeWidth="3"><path d="M55 25 h150 v55 a12 12 0 0 1 -12 12 H67 a12 12 0 0 1 -12 -12 Z" /><path d="M55 45 h150 M130 25 v38 M105 78 h50" /><circle cx="130" cy="63" r="10" fill="#bae6fd" /></g>}
                {i === 1 && <g fill="none" stroke="#0369a1" strokeWidth="3"><rect x="35" y="28" width="170" height="48" rx="24" /><circle cx="75" cy="88" r="12" /><circle cx="175" cy="88" r="12" /><path d="M205 52 h25 M115 28 v-10 h30 v10" /></g>}
                {i === 2 && <g fill="none" stroke="#0369a1" strokeWidth="3"><path d="M95 12 h70 v62 l-35 28 -35 -28 Z" /><path d="M95 38 h70 M130 12 v62 M112 102 h36" /><circle cx="130" cy="55" r="9" fill="#bae6fd" /></g>}
                {i === 3 && <g fill="none" stroke="#0369a1" strokeWidth="3"><circle cx="65" cy="55" r="30" /><path d="M50 55 l11 11 l22 -25" stroke="#16a34a" /><circle cx="145" cy="55" r="30" /><path d="M145 38 v20 M145 68 v2" stroke="#d97706" /><circle cx="220" cy="55" r="28" /><path d="M207 42 l26 26 M233 42 l-26 26" stroke="#dc2626" /></g>}
              </svg>
              <p className="text-[11px] sm:text-xs text-gray-600 break-words">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const coldEn = {
  mainTitle: "Cold Chain Calculations, Checklist & Thresholds",
  description: "Cooling science, mixing temperature, bacterial growth, reception thresholds and the daily cold-chain checklist.",
  blocks: [
    {
      title: "1. The Science — Why Cooling Speed Decides Quality",
      content: `<p>Fresh milk is an excellent growth medium: water, lactose, protein, fat, minerals and near-neutral pH. Two different risks grow with time and temperature. <strong>Mesophilic bacteria</strong> multiply fastest in warm milk and produce lactic acid, so acidity rises and alcohol/COB tests turn positive. <strong>Psychrotrophic bacteria</strong> (especially Pseudomonas spp.) grow slowly even at refrigeration temperature and secrete heat-stable proteases and lipases; pasteurisation may kill the cells, but these enzymes can survive and later cause bitterness, rancidity, gelation and reduced shelf life. That is why "it was chilled eventually" is not good enough — the milk must be chilled <em>fast</em> and held cold for the shortest practical time.</p>
      <h4>Generation time — the hidden multiplier</h4><p>Bacterial growth is exponential: <code>N = N0 × 2^(t / g)</code>, where N0 is the starting count, t is time and g is generation (doubling) time. Example: N0 = 10,000 CFU/mL, g = 30 min at warm temperature, t = 6 h = 12 generations → N = 10,000 × 2^12 = <strong>40,960,000 CFU/mL</strong>. At proper refrigeration the same organisms may barely double in that period. Every warm hour is therefore not "one hour lost" — it can multiply the load many times over.</p>
      <h4>Q10 idea</h4><p>Many biological rates roughly double or triple for every 10 °C rise (Q10 ≈ 2–3) within their favourable range. Cooling from 30 °C to 10 °C can therefore slow growth several-fold, and cooling to ≤4 °C slows it far more. Temperature control is the cheapest preservative in dairying.</p>`,
    },
    {
      title: "2. Worked Calculations — Mixing, Cooling Load, Holding",
      content: `<h4>Mixing temperature (warm milk into cold milk)</h4><p><code>Tmix = (m1T1 + m2T2) / (m1 + m2)</code>. Example: 800 kg milk at 4 °C + 200 kg fresh milk at 32 °C → Tmix = (800×4 + 200×32)/1000 = <strong>9.6 °C</strong>. One warm addition can push a whole BMC/silo out of the safe zone. Pre-cool fresh milk or add it through a plate cooler; never use the cold silo as the cooler for warm milk.</p>
      <h4>Cooling load (heat to remove)</h4><p><code>Q = m × cp × ΔT</code>, with milk cp ≈ 3.93 kJ/kg·°C. Example: chill 1,000 kg from 35 °C to 4 °C (ΔT = 31) → Q = 1000 × 3.93 × 31 ≈ <strong>121,830 kJ ≈ 33.8 kWh of cooling</strong> (before equipment inefficiency and heat gains). This is why undersized BMCs, dirty condensers and overfilled tanks show up first as slow cooling and rising acidity.</p>
      <h4>Volume from weight</h4><p>Milk density is about 1.030 kg/L. <code>Volume (L) = Weight (kg) / 1.030</code>. Example: 5,150 kg ≈ <strong>5,000 L</strong>. Use the plant's calibrated density/temperature correction for payment and inventory.</p>
      <h4>Holding discipline</h4><p>Record for every silo: source, date/time filled, temperature trend, tests done, and planned use. Follow <strong>FEFO</strong> (first-expiry/first-in first-out). Long cold holding is not harmless: psychrotroph enzymes accumulate even when the milk still smells normal.</p>`,
    },
    {
      title: "3. Reception Thresholds — Accept, Hold or Reject",
      content: `<p>Use the plant SOP and customer specification as final. The typical teaching pattern below shows how decisions are structured; it does not replace validated limits.</p>
      <table><thead><tr><th>Check</th><th>Accept pattern</th><th>Hold / investigate</th><th>Reject pattern</th></tr></thead><tbody>
      <tr><td>Temperature on arrival</td><td>Cold, near ≤4–6 °C for chilled milk</td><td>Above target, short transit, tests normal</td><td>Warm with sour smell / high acidity</td></tr>
      <tr><td>Smell / appearance</td><td>Clean, sweet, no sediment</td><td>Slight feed odour, recheck after aeration</td><td>Sour, putrid, chemical, visible dirt/clots</td></tr>
      <tr><td>Alcohol / COB test</td><td>Negative (no flakes/clot)</td><td>Borderline — repeat + acidity + lab</td><td>Positive with developed acidity</td></tr>
      <tr><td>Titratable acidity</td><td>Within plant range for fresh milk</td><td>Rising trend vs route history</td><td>Clearly developed acidity</td></tr>
      <tr><td>Added water suspicion</td><td>CLR/freezing point normal</td><td>Borderline — confirm in lab</td><td>Confirmed watering/adulteration</td></tr>
      <tr><td>Antibiotic residue</td><td>Negative screening</td><td>Invalid/unclear — retest segregated</td><td>Positive — segregate, do not process for food</td></tr>
      </tbody></table>
      <p><strong>Sampling rule:</strong> agitate/mix properly before sampling, sample from a representative point, label route + date + time, and keep a retained sample chilled. A perfect test on a badly taken sample still gives a wrong decision.</p>`,
    },
    {
      title: "4. Daily / Weekly Cold-Chain Checklist",
      content: `<ul>
      <li><strong>Every milking:</strong> clean udder and equipment, foremilk/strip-cup check, exclude abnormal/mastitic milk, chill immediately, record quantity and temperature.</li>
      <li><strong>Every tanker:</strong> CIP status, seals, previous load, loading temperature/time, arrival temperature/time, sample identity, route-wise test results.</li>
      <li><strong>Every silo:</strong> temperature trend (not only one reading), agitation working, level, FEFO plan, no warm-milk addition, CIP due status.</li>
      <li><strong>Daily:</strong> BMC/silo thermometer cross-check with a reference thermometer, condenser cleanliness, door/gasket condition, drain and floor hygiene, chemical stock and labels.</li>
      <li><strong>Weekly:</strong> temperature logger download/review, agitator and spray-ball check, calibration status of thermometers/scales, trend review of acidity, MBRT/SPC and rejection reasons by route.</li>
      <li><strong>Monthly:</strong> preventive maintenance of refrigeration, insulation damage survey, CIP validation (riboflavin/ATP/micro as per SOP), supplier training review for repeat problem routes.</li>
      <li><strong>Safety:</strong> ammonia/refrigerant leak procedure where applicable, electrical safety in wet areas, tanker manhole fall protection, chemical PPE, and lockout-tagout before agitator/pump maintenance.</li></ul>`,
    },
  ],
};

const coldHi = {
  mainTitle: "Cold Chain Calculations, Checklist aur Thresholds",
  description: "Cooling science, mixing temperature, bacterial growth, reception thresholds aur roz ki cold-chain checklist.",
  blocks: [
    {
      title: "1. Science — Cooling ki Speed hi Quality Kyun Decide Karti Hai",
      content: `<p>Taaza doodh bacteria ke liye behtareen growth medium hai: paani, lactose, protein, fat, minerals aur lagbhag neutral pH. Samay aur temperature ke saath do alag risk badhte hain. <strong>Mesophilic bacteria</strong> garam doodh me sabse tez badhte hain aur lactic acid banate hain, isliye acidity badhti hai aur alcohol/COB test positive hone lagta hai. <strong>Psychrotrophic bacteria</strong> (khaas taur par Pseudomonas spp.) refrigeration temperature par bhi dheere-dheere badhte hain aur heat-stable protease/lipase enzyme chhodte hain; pasteurisation cells ko maar sakta hai, lekin ye enzyme bach kar baad me kadwahat, rancidity, gelation aur kam shelf life kar sakte hain. Isliye "aakhir me chill kar diya" kaafi nahi hai — doodh <em>jaldi</em> chill ho aur kam se kam samay cold rakha jaye.</p>
      <h4>Generation time — chhupa hua multiplier</h4><p>Bacterial growth exponential hoti hai: <code>N = N0 × 2^(t / g)</code>, jahan N0 shuru ka count, t samay aur g generation (doubling) time hai. Example: N0 = 10,000 CFU/mL, garam temperature par g = 30 min, t = 6 h = 12 generations → N = 10,000 × 2^12 = <strong>40,960,000 CFU/mL</strong>. Sahi refrigeration par wahi organisms is samay me mushkil se double honge. Har garam ghanta sirf "ek ghanta gaya" nahi hai — load kai guna badh sakta hai.</p>
      <h4>Q10 ka idea</h4><p>Kai biological rates har 10 °C badhne par lagbhag double-triple ho jaati hain (Q10 ≈ 2–3), apni favourable range ke andar. 30 °C se 10 °C tak cooling growth ko kai guna dheema kar sakti hai, aur ≤4 °C tak cooling aur bhi zyada. Temperature control dairy ka sabse sasta preservative hai.</p>`,
    },
    {
      title: "2. Worked Calculations — Mixing, Cooling Load, Holding",
      content: `<h4>Mixing temperature (garam doodh thande doodh me)</h4><p><code>Tmix = (m1T1 + m2T2) / (m1 + m2)</code>. Example: 800 kg doodh 4 °C par + 200 kg taaza doodh 32 °C par → Tmix = (800×4 + 200×32)/1000 = <strong>9.6 °C</strong>. Ek garam addition poore BMC/silo ko safe zone se bahar kar sakta hai. Taaza doodh pehle pre-cool karo ya plate cooler se daalo; thande silo ko garam doodh ka cooler mat banao.</p>
      <h4>Cooling load (nikalni wali garmi)</h4><p><code>Q = m × cp × ΔT</code>, doodh ka cp ≈ 3.93 kJ/kg·°C. Example: 1,000 kg ko 35 °C se 4 °C tak chill karna (ΔT = 31) → Q = 1000 × 3.93 × 31 ≈ <strong>121,830 kJ ≈ 33.8 kWh cooling</strong> (equipment inefficiency aur heat gain se pehle). Isliye chhota BMC, ganda condenser aur overfilled tank sabse pehle slow cooling aur badhti acidity me dikhta hai.</p>
      <h4>Weight se volume</h4><p>Doodh ki density lagbhag 1.030 kg/L hoti hai. <code>Volume (L) = Weight (kg) / 1.030</code>. Example: 5,150 kg ≈ <strong>5,000 L</strong>. Payment aur inventory ke liye plant ki calibrated density/temperature correction use karo.</p>
      <h4>Holding discipline</h4><p>Har silo ke liye record rakho: source, bharne ki date/time, temperature trend, kiye gaye tests aur planned use. <strong>FEFO</strong> follow karo (purana pehle use). Lamba cold holding bhi nuksaan-rahit nahi hai: doodh ki smell normal rehte hue bhi psychrotroph enzyme jama hote rehte hain.</p>`,
    },
    {
      title: "3. Reception Thresholds — Accept, Hold ya Reject",
      content: `<p>Plant SOP aur customer specification hi final hai. Neeche ka typical teaching pattern sirf decision ka structure dikhata hai; ye validated limits ki jagah nahi leta.</p>
      <table><thead><tr><th>Check</th><th>Accept pattern</th><th>Hold / jaanch</th><th>Reject pattern</th></tr></thead><tbody>
      <tr><td>Aane par temperature</td><td>Thanda, chilled doodh ke liye ≤4–6 °C ke paas</td><td>Target se upar, chhota transit, tests normal</td><td>Garam, khatti smell / zyada acidity ke saath</td></tr>
      <tr><td>Smell / appearance</td><td>Saaf, meethi, sediment nahi</td><td>Halki feed odour, aeration ke baad recheck</td><td>Khatti, sadi, chemical smell, dikhne wali gandagi/clots</td></tr>
      <tr><td>Alcohol / COB test</td><td>Negative (flakes/clot nahi)</td><td>Borderline — repeat + acidity + lab</td><td>Developed acidity ke saath positive</td></tr>
      <tr><td>Titratable acidity</td><td>Taaze doodh ki plant range me</td><td>Route history se badhta trend</td><td>Saaf developed acidity</td></tr>
      <tr><td>Paani milawat ka shak</td><td>CLR/freezing point normal</td><td>Borderline — lab me confirm</td><td>Confirmed watering/adulteration</td></tr>
      <tr><td>Antibiotic residue</td><td>Screening negative</td><td>Invalid/unclear — alag rakh kar retest</td><td>Positive — alag rakho, food ke liye process mat karo</td></tr>
      </tbody></table>
      <p><strong>Sampling rule:</strong> sample se pehle sahi agitation/mixing karo, representative point se sample lo, route + date + time label karo aur retained sample chilled rakho. Galat liye gaye sample par perfect test bhi galat decision dega.</p>`,
    },
    {
      title: "4. Roz / Hafta Cold-Chain Checklist",
      content: `<ul>
      <li><strong>Har milking:</strong> saaf than aur equipment, foremilk/strip-cup check, abnormal/mastitic doodh alag, turant chill, quantity aur temperature record.</li>
      <li><strong>Har tanker:</strong> CIP status, seals, pichhla load, loading temperature/time, arrival temperature/time, sample identity, route-wise test results.</li>
      <li><strong>Har silo:</strong> temperature trend (sirf ek reading nahi), agitation chal raha hai, level, FEFO plan, garam doodh addition nahi, CIP due status.</li>
      <li><strong>Roz:</strong> BMC/silo thermometer ka reference thermometer se cross-check, condenser safai, door/gasket haalat, drain aur floor hygiene, chemical stock aur labels.</li>
      <li><strong>Hafta:</strong> temperature logger download/review, agitator aur spray-ball check, thermometer/scale calibration status, acidity, MBRT/SPC aur route-wise rejection reasons ka trend review.</li>
      <li><strong>Mahina:</strong> refrigeration preventive maintenance, insulation damage survey, CIP validation (SOP ke hisaab se riboflavin/ATP/micro), repeat problem routes ke liye supplier training review.</li>
      <li><strong>Safety:</strong> jahan lagu ho ammonia/refrigerant leak procedure, geele area me electrical safety, tanker manhole fall protection, chemical PPE, aur agitator/pump maintenance se pehle lockout-tagout.</li></ul>`,
    },
  ],
};

const troubleEn = {
  mainTitle: "Troubleshooting & Spoilage Science",
  description: "Souring, psychrotroph damage, mastitis milk, residues, watering and off-flavours — cause, confirmation and corrective action.",
  blocks: [
    {
      title: "1. Spoilage Map — What Is Actually Happening in the Milk",
      content: `<p><strong>Souring:</strong> lactic acid bacteria convert lactose to lactic acid; pH falls from about 6.6–6.8 toward the casein isoelectric region near 4.6, so milk curdles on heating and alcohol tests fail. <strong>Proteolysis:</strong> bacterial/psychrotroph proteases break casein into bitter peptides and destabilise UHT/powder systems. <strong>Lipolysis:</strong> lipases split milk fat into free fatty acids, giving rancid, soapy or goaty flavours; agitation, foaming, freezing-thawing and damaged fat-globule membranes accelerate it. <strong>Oxidation:</strong> light, copper/iron contamination and air incorporation create cardboard/metallic flavours. Correct diagnosis matters because the same complaint — "bad taste" — can come from four different mechanisms with four different fixes.</p>`,
    },
    {
      title: "2. Problem, Likely Cause, Confirmation, Action",
      content: `<table><thead><tr><th>Problem</th><th>Likely cause</th><th>Confirm by</th><th>Action</th></tr></thead><tbody>
      <tr><td>Acidity rising on route</td><td>Slow chilling, long warm transit, dirty cans</td><td>Temp log, acidity trend, MBRT/SPC</td><td>Pre-cool, shorten route, can washing + sanitiser, supplier training</td></tr>
      <tr><td>Alcohol positive, acidity near normal</td><td>Colostrum, mastitis/high SCC, mineral imbalance, late lactation</td><td>SCC/CMT, history, repeat test, lab profile</td><td>Segregate abnormal milk; veterinary/herd action</td></tr>
      <tr><td>Bitter taste after storage</td><td>Psychrotroph proteolysis, long cold holding</td><td>Psychrotroph count, holding time/temp review</td><td>Shorten holding, faster chilling, hygiene of BMC/silo, FEFO</td></tr>
      <tr><td>Rancid / soapy flavour</td><td>Lipolysis from agitation, foaming, pumping air, freeze-thaw</td><td>Free fatty acids, handling audit</td><td>Gentle agitation, no air leaks, correct pump operation, avoid partial freezing</td></tr>
      <tr><td>Sediment / dirt</td><td>Poor udder prep, open cans, dirty strainer</td><td>Sediment test, route inspection</td><td>Udder prep, covered cans, strainer cleaning/replacement</td></tr>
      <tr><td>Low CLR / suspected watering</td><td>Added water or low solids</td><td>Freezing point, SNF, route comparison</td><td>Segregate, lab confirm, supplier action per policy</td></tr>
      <tr><td>Antibiotic positive</td><td>Treated animal milked into bulk, withdrawal not followed</td><td>Repeat screening + confirmatory lab</td><td>Segregate and dispose per SOP; farm medicine-record training</td></tr>
      <tr><td>High SPC but acidity normal</td><td>Cold but dirty milk; psychrotroph load</td><td>SPC, psychrotroph, equipment swabs/ATP</td><td>Equipment hygiene, CIP validation, water quality check</td></tr>
      </tbody></table>`,
    },
    {
      title: "3. Mastitis, Colostrum and Abnormal Milk — Segregate Early",
      content: `<p>Mastitic milk has higher somatic cell count, altered salts, higher pH, lower lactose/casein quality and enzymes that damage processing yield. Colostrum is naturally high in protein/immunoglobulins and heat-unstable. Neither belongs in the normal bulk supply. Use foremilk/strip-cup observation, CMT/SCC screening where available, treatment records and withdrawal discipline. The cheapest quality laboratory is at the udder: abnormal milk kept out at milking never has to be rejected at the plant.</p>
      <h4>Water quality link</h4><p>Cleaning water with high microbial load, hardness or residual contamination re-seeds "clean" equipment. Verify water potability, sanitiser concentration and contact time; a correct CIP chemical at the wrong concentration or temperature is only expensive water.</p>`,
    },
    {
      title: "4. Corrective Action Loop — Stop the Repeat, Not Only the Load",
      content: `<ol>
      <li><strong>Contain:</strong> segregate the doubtful milk; protect the good silo first.</li>
      <li><strong>Confirm:</strong> repeat the test correctly and send a labelled retained sample to the lab.</li>
      <li><strong>Trace:</strong> route, farmer group, tanker, BMC, time-temperature history and previous 7-day trend.</li>
      <li><strong>Correct:</strong> fix the mechanism — chilling, hygiene, milking practice, transport time, CIP or training.</li>
      <li><strong>Verify:</strong> next 3–5 collections from that route get enhanced checks until the trend is normal again.</li>
      <li><strong>Record:</strong> rejection reason codes and trend charts turn daily firefighting into supplier development.</li></ol>
      <p><strong>Safety note:</strong> never taste doubtful milk to judge it. Use smell, appearance and laboratory tests, with PPE for chemical handling and tanker/silo entry only under the plant confined-space procedure.</p>`,
    },
  ],
};

const troubleHi = {
  mainTitle: "Troubleshooting aur Spoilage Science",
  description: "Khatas, psychrotroph damage, mastitis doodh, residues, paani milawat aur off-flavours — kaaran, confirmation aur corrective action.",
  blocks: [
    {
      title: "1. Spoilage Map — Doodh ke Andar Asal me Ho Kya Raha Hai",
      content: `<p><strong>Khatas (souring):</strong> lactic acid bacteria lactose ko lactic acid me badalte hain; pH lagbhag 6.6–6.8 se casein isoelectric region 4.6 ki taraf girta hai, isliye doodh garam karne par phat-ta hai aur alcohol test fail hota hai. <strong>Proteolysis:</strong> bacterial/psychrotroph protease casein ko kadwe peptides me todte hain aur UHT/powder system ko unstable karte hain. <strong>Lipolysis:</strong> lipase milk fat ko free fatty acids me todta hai, jisse rancid, sabun-jaisa ya bakri-jaisa flavour aata hai; zyada agitation, foaming, freezing-thawing aur fat-globule membrane damage ise tez karta hai. <strong>Oxidation:</strong> roshni, copper/iron contamination aur hawa milne se cardboard/metallic flavour banta hai. Sahi diagnosis zaroori hai kyunki ek hi shikayat — "swaad kharab hai" — chaar alag mechanism se aa sakti hai aur chaaro ka ilaaj alag hai.</p>`,
    },
    {
      title: "2. Problem, Sambhavit Kaaran, Confirmation, Action",
      content: `<table><thead><tr><th>Problem</th><th>Sambhavit kaaran</th><th>Confirm kaise karein</th><th>Action</th></tr></thead><tbody>
      <tr><td>Route par acidity badhna</td><td>Slow chilling, lamba garam transit, gande can</td><td>Temp log, acidity trend, MBRT/SPC</td><td>Pre-cool, route chhota, can washing + sanitiser, supplier training</td></tr>
      <tr><td>Alcohol positive, acidity lagbhag normal</td><td>Colostrum, mastitis/zyada SCC, mineral imbalance, late lactation</td><td>SCC/CMT, history, repeat test, lab profile</td><td>Abnormal doodh alag; veterinary/herd action</td></tr>
      <tr><td>Storage ke baad kadwa swaad</td><td>Psychrotroph proteolysis, lamba cold holding</td><td>Psychrotroph count, holding time/temp review</td><td>Holding chhota, tez chilling, BMC/silo hygiene, FEFO</td></tr>
      <tr><td>Rancid / sabun-jaisa flavour</td><td>Agitation, foaming, pump se hawa, freeze-thaw se lipolysis</td><td>Free fatty acids, handling audit</td><td>Halka agitation, air leak band, sahi pump operation, partial freezing se bacho</td></tr>
      <tr><td>Sediment / gandagi</td><td>Kharab udder prep, khule can, ganda strainer</td><td>Sediment test, route inspection</td><td>Udder prep, dhake hue can, strainer safai/badlav</td></tr>
      <tr><td>Kam CLR / paani ka shak</td><td>Paani milaya gaya ya kam solids</td><td>Freezing point, SNF, route comparison</td><td>Alag rakho, lab confirm, policy ke hisaab se supplier action</td></tr>
      <tr><td>Antibiotic positive</td><td>Ilaaj wale janwar ka doodh bulk me, withdrawal follow nahi</td><td>Repeat screening + confirmatory lab</td><td>Alag rakho aur SOP se dispose; farm medicine-record training</td></tr>
      <tr><td>SPC zyada lekin acidity normal</td><td>Thanda lekin ganda doodh; psychrotroph load</td><td>SPC, psychrotroph, equipment swab/ATP</td><td>Equipment hygiene, CIP validation, paani quality check</td></tr>
      </tbody></table>`,
    },
    {
      title: "3. Mastitis, Colostrum aur Abnormal Doodh — Jaldi Alag Karo",
      content: `<p>Mastitic doodh me somatic cell count zyada, salts badle hue, pH zyada, lactose/casein quality kam aur processing yield bigaadne wale enzyme hote hain. Colostrum me naturally protein/immunoglobulin zyada aur heat-stability kam hoti hai. Dono normal bulk supply me nahi jaane chahiye. Foremilk/strip-cup observation, jahan available ho CMT/SCC screening, treatment records aur withdrawal discipline use karo. Sabse sasti quality laboratory than par hai: milking par roka gaya abnormal doodh plant par reject hi nahi karna padta.</p>
      <h4>Paani quality ka link</h4><p>Zyada microbial load, hardness ya bachi hui gandagi wala cleaning water "saaf" equipment ko dobara seed kar deta hai. Paani ki potability, sanitiser concentration aur contact time verify karo; galat concentration ya temperature par sahi CIP chemical bhi sirf mehenga paani hai.</p>`,
    },
    {
      title: "4. Corrective Action Loop — Sirf Load Nahi, Repeat Roko",
      content: `<ol>
      <li><strong>Contain:</strong> doubtful doodh alag rakho; pehle acche silo ko bachao.</li>
      <li><strong>Confirm:</strong> test sahi tareeke se repeat karo aur labelled retained sample lab bhejo.</li>
      <li><strong>Trace:</strong> route, farmer group, tanker, BMC, time-temperature history aur pichhle 7 din ka trend dekho.</li>
      <li><strong>Correct:</strong> mechanism theek karo — chilling, hygiene, milking practice, transport time, CIP ya training.</li>
      <li><strong>Verify:</strong> us route ki agli 3–5 collections par enhanced check rakho jab tak trend normal na ho.</li>
      <li><strong>Record:</strong> rejection reason codes aur trend chart roz ki firefighting ko supplier development me badal dete hain.</li></ol>
      <p><strong>Safety note:</strong> doubtful doodh ko chakh kar kabhi judge mat karo. Smell, appearance aur laboratory tests use karo, chemical handling me PPE pehno, aur tanker/silo entry sirf plant confined-space procedure se karo.</p>`,
    },
  ],
};

export const milkHandlingPracticalContent = {
  en: { coldChain: coldEn, troubleshooting: troubleEn },
  hi: { coldChain: coldHi, troubleshooting: troubleHi },
};
