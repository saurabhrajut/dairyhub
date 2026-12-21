"use client";

// Chromatography upgrade visuals + practical topics (English + Hinglish, same numbers)

const T = {
  en: {
    glance: "Separation at a Glance — Mixture se Alag Peaks",
    glanceSub: "Stationary phase se zyada chipakne wala component der se nikalta hai (zyada retention time).",
    mixture: "Mixture in",
    peakA: "Peak A · 5.20 min",
    peakB: "Peak B · 5.80 min",
    rs: "Resolution Rs = 1.88 (baseline separation ≥ 1.5)",
    methodTitle: "Kaunsi Technique Kab? — Dairy Method Selection",
    cols: ["Technique", "Kiske liye best", "Dairy example"],
    rows: [
      ["HPLC / UHPLC", "Non-volatile, heat-sensitive compounds", "Aflatoxin M1, vitamins, lactose, preservatives"],
      ["GC / GC-MS", "Volatile / derivatised compounds", "Fatty acids (FAME), flavour volatiles, pesticides"],
      ["TLC / HPTLC", "Fast screening, kam cost", "Lipid classes, adulterant screening, dyes"],
      ["Ion Exchange", "Charged molecules", "Amino acids, minerals, whey protein fractions"],
      ["Size Exclusion", "Molecular size ke hisaab se", "Protein MW, casein micelle / aggregates"],
    ],
    diagrams: "Labelled Diagrams — GC · TLC · Ion Exchange · Size Exclusion",
    gc: "GC Flow", tlc: "TLC Plate (Rf = 0.60)", iec: "Ion Exchange Column", sec: "Size Exclusion Column",
    gcParts: "Carrier gas → Injector → Oven + Column → Detector → Data",
    tlcParts: "Spot 4.2 cm / Solvent front 7.0 cm → Rf = 0.60",
    iecParts: "Charged resin beads · salt/pH gradient se elution",
    secParts: "Bade molecules pehle, chhote pores me phas kar baad me",
  },
  hi: {
    glance: "Separation at a Glance — Mixture se Alag Peaks",
    glanceSub: "Stationary phase se zyada chipakne wala component der se nikalta hai (zyada retention time).",
    mixture: "Mixture andar",
    peakA: "Peak A · 5.20 min",
    peakB: "Peak B · 5.80 min",
    rs: "Resolution Rs = 1.88 (baseline separation ≥ 1.5)",
    methodTitle: "Kaunsi Technique Kab? — Dairy Method Selection",
    cols: ["Technique", "Kiske liye best", "Dairy example"],
    rows: [
      ["HPLC / UHPLC", "Non-volatile, heat-sensitive compounds", "Aflatoxin M1, vitamins, lactose, preservatives"],
      ["GC / GC-MS", "Volatile / derivatised compounds", "Fatty acids (FAME), flavour volatiles, pesticides"],
      ["TLC / HPTLC", "Fast screening, kam cost", "Lipid classes, adulterant screening, dyes"],
      ["Ion Exchange", "Charged molecules", "Amino acids, minerals, whey protein fractions"],
      ["Size Exclusion", "Molecular size ke hisaab se", "Protein MW, casein micelle / aggregates"],
    ],
    diagrams: "Labelled Diagrams — GC · TLC · Ion Exchange · Size Exclusion",
    gc: "GC Flow", tlc: "TLC Plate (Rf = 0.60)", iec: "Ion Exchange Column", sec: "Size Exclusion Column",
    gcParts: "Carrier gas → Injector → Oven + Column → Detector → Data",
    tlcParts: "Spot 4.2 cm / Solvent front 7.0 cm → Rf = 0.60",
    iecParts: "Charged resin beads · salt/pH gradient se elution",
    secParts: "Bade molecules pehle, chhote pores me phas kar baad me",
  },
};

export function ChromatographyHomeVisuals({ lang }: { lang: "hi" | "en" }) {
  const t = T[lang];
  return (
    <div className="space-y-4 min-w-0">
      <div className="bg-white border border-sky-200 rounded-2xl p-3 sm:p-5 shadow-sm overflow-hidden">
        <h3 className="font-bold text-sky-900 text-sm sm:text-base break-words">{t.glance}</h3>
        <p className="text-xs sm:text-sm text-gray-600 mt-1 break-words">{t.glanceSub}</p>
        <svg viewBox="0 0 640 190" className="w-full h-auto mt-3" role="img" aria-label="Chromatogram with two separated peaks">
          <rect x="10" y="70" width="90" height="52" rx="10" fill="#e0f2fe" stroke="#0284c7" />
          <circle cx="38" cy="90" r="9" fill="#2563eb" /><circle cx="62" cy="104" r="9" fill="#dc2626" /><circle cx="78" cy="86" r="7" fill="#2563eb" />
          <text x="55" y="140" textAnchor="middle" fontSize="12" fill="#334155">{t.mixture}</text>
          <path d="M105 96 H170" stroke="#0284c7" strokeWidth="4" markerEnd="url(#arr)" />
          <rect x="175" y="58" width="120" height="76" rx="12" fill="#f1f5f9" stroke="#64748b" />
          {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={192 + (i % 6) * 17} cy={74 + Math.floor(i / 6) * 16} r="5" fill={i % 3 ? "#cbd5e1" : "#93c5fd"} />)}
          <text x="235" y="152" textAnchor="middle" fontSize="12" fill="#334155">Column</text>
          <path d="M300 96 H350" stroke="#0284c7" strokeWidth="4" />
          <path d="M355 160 H625 M370 160 C395 160 400 55 425 55 C450 55 455 160 480 160 C505 160 510 35 538 35 C566 35 572 160 600 160" fill="none" stroke="#0f766e" strokeWidth="4" />
          <text x="425" y="42" textAnchor="middle" fontSize="12" fill="#2563eb">{t.peakA}</text>
          <text x="538" y="22" textAnchor="middle" fontSize="12" fill="#dc2626">{t.peakB}</text>
          <defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#0284c7" /></marker></defs>
        </svg>
        <p className="text-xs sm:text-sm font-semibold text-teal-800 bg-teal-50 rounded-lg px-3 py-2 break-words">{t.rs}</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-3 sm:p-5 shadow-sm overflow-hidden">
        <h3 className="font-bold text-gray-900 text-sm sm:text-base break-words">{t.methodTitle}</h3>
        <div className="overflow-x-auto w-full mt-3 rounded-xl border border-gray-200">
          <table className="w-full text-xs sm:text-sm" style={{ minWidth: 520 }}>
            <thead><tr className="bg-sky-50">{t.cols.map(c => <th key={c} className="text-left p-2.5 border-b border-gray-200">{c}</th>)}</tr></thead>
            <tbody>{t.rows.map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i} className="p-2.5 border-b border-gray-100 align-top break-words">{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-3 sm:p-5 shadow-sm overflow-hidden">
        <h3 className="font-bold text-gray-900 text-sm sm:text-base break-words">{t.diagrams}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 min-w-0">
          {[
            { title: t.gc, body: t.gcParts, art: "M10 55 H55 M55 30 v50 M55 55 C90 20 120 90 155 55 C190 20 220 90 250 55" },
            { title: t.tlc, body: t.tlcParts, art: "M90 15 V105 M150 15 V105 M90 35 H150 M105 58 a8 8 0 1 0 .1 0 M132 82 a8 8 0 1 0 .1 0" },
            { title: t.iec, body: t.iecParts, art: "M95 12 h70 M105 12 v82 h50 V12 M115 35 a7 7 0 1 0 .1 0 M142 58 a7 7 0 1 0 .1 0 M120 82 a7 7 0 1 0 .1 0" },
            { title: t.sec, body: t.secParts, art: "M95 12 h70 M105 12 v82 h50 V12 M122 38 a15 15 0 1 0 .1 0 M140 74 a6 6 0 1 0 .1 0" },
          ].map(d => (
            <div key={d.title} className="border border-sky-100 bg-sky-50/50 rounded-xl p-3 min-w-0 overflow-hidden">
              <p className="font-semibold text-sky-900 text-xs sm:text-sm break-words">{d.title}</p>
              <svg viewBox="0 0 260 120" className="w-full h-auto my-1" role="img" aria-label={d.title}>
                <path d={d.art} fill="none" stroke="#0369a1" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <p className="text-[11px] sm:text-xs text-gray-600 break-words">{d.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const calcEn = {
  mainTitle: "Calculations, Checklist & Troubleshooting",
  description: "Resolution, retention factor, selectivity, plates, Rf — worked examples, daily checklist and common problems.",
  calculations: {
    title: "Core Calculations — Worked Examples",
    content: `<h4>1. Resolution (Rs)</h4><p><code>Rs = 2(tR2 − tR1) / (w1 + w2)</code>. Example: tR1 = 5.20 min, tR2 = 5.80 min, w1 = 0.30 min, w2 = 0.34 min → Rs = 2(0.60)/0.64 = <strong>1.88</strong>. Baseline separation ke liye Rs ≥ 1.5 chahiye.</p>
    <h4>2. Retention Factor (k)</h4><p><code>k = (tR − t0) / t0</code>. Example: tR = 6.0 min, t0 = 1.5 min → k = <strong>3.0</strong>. Practical range aam taur par 1–10.</p>
    <h4>3. Selectivity (α)</h4><p><code>α = k2 / k1</code>. Example: k2 = 3.6, k1 = 3.0 → α = <strong>1.20</strong>. α = 1 matlab dono peaks alag nahi hongi.</p>
    <h4>4. Theoretical Plates (N) aur HETP</h4><p><code>N = 16(tR / w)²</code>. Example: tR = 6.0 min, w = 0.30 min → N = <strong>6,400</strong>. 150 mm column par HETP = 150/6400 = <strong>0.0234 mm</strong>.</p>
    <h4>5. TLC Rf Value</h4><p><code>Rf = spot distance / solvent-front distance</code>. Example: 4.2 cm / 7.0 cm = <strong>0.60</strong>. Rf hamesha 0–1 ke beech hota hai.</p>`,
  },
  checklist: {
    title: "Daily / Weekly Operator Checklist",
    content: `<ul>
    <li><strong>Roz:</strong> mobile phase / carrier gas level, leaks, pressure trend, blank + standard run, column temperature.</li>
    <li><strong>Har batch:</strong> system suitability — Rs ≥ 1.5, retention time repeatability, tailing factor, standard recovery.</li>
    <li><strong>Weekly:</strong> guard column / liner check, detector lamp energy (UV), solvent filters, waste bottle level.</li>
    <li><strong>Monthly:</strong> pump seal / injector maintenance record, calibration verification, column performance trend review.</li>
    <li><strong>Safety:</strong> solvent vapour, gas cylinder chain + leak test, chemical waste alag labelled container me, PPE.</li></ul>`,
  },
  troubleshooting: {
    title: "Troubleshooting — Problem, Kaaran, Upaay",
    content: `<table><thead><tr><th>Problem</th><th>Aam kaaran</th><th>Upaay</th></tr></thead><tbody>
    <tr><td>Pressure zyada</td><td>Guard column / frit block, galat flow</td><td>Guard badlo, flow aur solvent check karo</td></tr>
    <tr><td>Peak tailing</td><td>Active sites, overload, pH galat</td><td>Kam injection, sahi buffer/pH, column check</td></tr>
    <tr><td>Split peak</td><td>Injector / void volume, sample solvent mismatch</td><td>Sample ko mobile phase me dilute karo</td></tr>
    <tr><td>Retention shift</td><td>Temperature, mobile phase composition</td><td>Oven temp stable, fresh mobile phase</td></tr>
    <tr><td>Baseline drift / ghost peaks</td><td>Contaminated solvent, gradient impurity</td><td>HPLC-grade solvent, blank run, degassing</td></tr>
    <tr><td>No peaks</td><td>Detector setting, injection fail, galat wavelength</td><td>Standard inject karke system verify karo</td></tr>
    </tbody></table><p>Note: method ke validated limits hi final hain — upar wale numbers seekhne ke example hain, koi regulation limit nahi.</p>`,
  },
};

const calcHi = {
  mainTitle: "Calculations, Checklist aur Troubleshooting",
  description: "Resolution, retention factor, selectivity, plates, Rf — worked examples, roz ki checklist aur aam problems.",
  calculations: {
    title: "Core Calculations — Worked Examples",
    content: `<h4>1. Resolution (Rs)</h4><p><code>Rs = 2(tR2 − tR1) / (w1 + w2)</code>. Example: tR1 = 5.20 min, tR2 = 5.80 min, w1 = 0.30 min, w2 = 0.34 min → Rs = 2(0.60)/0.64 = <strong>1.88</strong>. Baseline separation ke liye Rs ≥ 1.5 chahiye.</p>
    <h4>2. Retention Factor (k)</h4><p><code>k = (tR − t0) / t0</code>. Example: tR = 6.0 min, t0 = 1.5 min → k = <strong>3.0</strong>. Practical range aam taur par 1–10.</p>
    <h4>3. Selectivity (α)</h4><p><code>α = k2 / k1</code>. Example: k2 = 3.6, k1 = 3.0 → α = <strong>1.20</strong>. α = 1 matlab dono peaks alag nahi hongi.</p>
    <h4>4. Theoretical Plates (N) aur HETP</h4><p><code>N = 16(tR / w)²</code>. Example: tR = 6.0 min, w = 0.30 min → N = <strong>6,400</strong>. 150 mm column par HETP = 150/6400 = <strong>0.0234 mm</strong>.</p>
    <h4>5. TLC Rf Value</h4><p><code>Rf = spot distance / solvent-front distance</code>. Example: 4.2 cm / 7.0 cm = <strong>0.60</strong>. Rf hamesha 0–1 ke beech hota hai.</p>`,
  },
  checklist: {
    title: "Roz / Hafta Operator Checklist",
    content: `<ul>
    <li><strong>Roz:</strong> mobile phase / carrier gas level, leaks, pressure trend, blank + standard run, column temperature.</li>
    <li><strong>Har batch:</strong> system suitability — Rs ≥ 1.5, retention time repeatability, tailing factor, standard recovery.</li>
    <li><strong>Hafta:</strong> guard column / liner check, detector lamp energy (UV), solvent filters, waste bottle level.</li>
    <li><strong>Mahina:</strong> pump seal / injector maintenance record, calibration verification, column performance trend review.</li>
    <li><strong>Safety:</strong> solvent vapour, gas cylinder chain + leak test, chemical waste alag labelled container me, PPE.</li></ul>`,
  },
  troubleshooting: {
    title: "Troubleshooting — Problem, Kaaran, Upaay",
    content: `<table><thead><tr><th>Problem</th><th>Aam kaaran</th><th>Upaay</th></tr></thead><tbody>
    <tr><td>Pressure zyada</td><td>Guard column / frit block, galat flow</td><td>Guard badlo, flow aur solvent check karo</td></tr>
    <tr><td>Peak tailing</td><td>Active sites, overload, pH galat</td><td>Kam injection, sahi buffer/pH, column check</td></tr>
    <tr><td>Split peak</td><td>Injector / void volume, sample solvent mismatch</td><td>Sample ko mobile phase me dilute karo</td></tr>
    <tr><td>Retention shift</td><td>Temperature, mobile phase composition</td><td>Oven temp stable, fresh mobile phase</td></tr>
    <tr><td>Baseline drift / ghost peaks</td><td>Contaminated solvent, gradient impurity</td><td>HPLC-grade solvent, blank run, degassing</td></tr>
    <tr><td>No peaks</td><td>Detector setting, injection fail, galat wavelength</td><td>Standard inject karke system verify karo</td></tr>
    </tbody></table><p>Note: method ke validated limits hi final hain — upar wale numbers seekhne ke example hain, koi regulation limit nahi.</p>`,
  },
};

export const chromatographyPracticalContent = { en: calcEn, hi: calcHi };
