"use client";

// Inline SVG diagrams (no external assets). Theme-aware via currentColor
// text + fixed accent fills that read on light/dark card backgrounds.
// Mobile-safe: viewBox scaling with max-width and horizontal scroll wrapper.

function DiagramFrame({
  title,
  caption,
  children,
}: {
  title: string;
  caption: string;
  children: React.ReactNode;
}) {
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

const label = { fontSize: 11, fill: "currentColor" } as const;
const small = { fontSize: 9.5, fill: "currentColor", opacity: 0.75 } as const;

export function CaseinMicelleDiagram() {
  const hairs = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2;
    const x1 = 160 + Math.cos(a) * 62;
    const y1 = 105 + Math.sin(a) * 62;
    const x2 = 160 + Math.cos(a) * 82;
    const y2 = 105 + Math.sin(a) * 82;
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#6366f1" strokeWidth={3} strokeLinecap="round" />;
  });
  const clusters: [number, number][] = [
    [130, 80], [180, 70], [200, 115], [150, 130], [115, 115], [170, 100], [140, 100],
  ];
  return (
    <DiagramFrame
      title="Casein Micelle — Structure"
      caption="κ-casein hairs form a stabilising brush on the surface; calcium phosphate nanoclusters hold αs- and β-casein together inside. Rennin cleaves κ-casein, the brush collapses and micelles aggregate into curd."
    >
      <svg viewBox="0 0 420 215" className="h-auto w-full max-w-[560px] text-slate-700" role="img" aria-label="Casein micelle diagram">
        {hairs}
        <circle cx={160} cy={105} r={64} fill="#e0e7ff" stroke="#6366f1" strokeWidth={2} />
        {clusters.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={13} fill="#c7d2fe" stroke="#818cf8" />
            <circle cx={x} cy={y} r={4} fill="#f59e0b" />
          </g>
        ))}
        <text x={160} y={200} textAnchor="middle" style={small}>Orange dots = calcium phosphate nanoclusters</text>
        <line x1={222} y1={55} x2={262} y2={40} stroke="currentColor" strokeWidth={1} />
        <text x={266} y={38} style={label}>κ-casein hairy layer</text>
        <line x1={196} y1={100} x2={262} y2={95} stroke="currentColor" strokeWidth={1} />
        <text x={266} y={93} style={label}>αs / β-casein core</text>
        <text x={266} y={108} style={small}>~50–300 nm diameter</text>
      </svg>
    </DiagramFrame>
  );
}

export function HtstFlowDiagram() {
  const box = (x: number, title: string, sub: string, fill: string) => (
    <g key={title}>
      <rect x={x} y={62} width={86} height={52} rx={10} fill={fill} stroke="#94a3b8" />
      <text x={x + 43} y={84} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>{title}</text>
      <text x={x + 43} y={100} textAnchor="middle" style={small}>{sub}</text>
    </g>
  );
  const arrow = (x: number) => (
    <path key={x} d={`M ${x} 88 L ${x + 22} 88 M ${x + 15} 81 L ${x + 23} 88 L ${x + 15} 95`} stroke="#475569" strokeWidth={2} fill="none" />
  );
  return (
    <DiagramFrame
      title="HTST Pasteurisation — Flow with Flow Diversion Valve (FDV)"
      caption="Milk is regenerated, heated to at least 72 °C, held 15 s in the holding tube, then the FDV sends under-temperature milk back to the balance tank and forwards only compliant milk to cooling and packing."
    >
      <svg viewBox="0 0 640 190" className="h-auto w-full max-w-[640px] text-slate-700" role="img" aria-label="HTST pasteurisation flow diagram">
        {box(8, "Balance Tank", "raw milk ~4 °C", "#dbeafe")}
        {arrow(96)}
        {box(120, "Regeneration", "heat recovery", "#fef3c7")}
        {arrow(208)}
        {box(232, "Heating", "≥72 °C", "#fee2e2")}
        {arrow(320)}
        {box(344, "Holding Tube", "15 seconds", "#ffedd5")}
        {arrow(432)}
        {box(456, "FDV", "temp. check", "#ede9fe")}
        {arrow(544)}
        {box(568, "Cooling", "≤4 °C · pack", "#dcfce7")}
        <path d="M 499 114 L 499 150 L 51 150 L 51 118" stroke="#dc2626" strokeWidth={2} fill="none" strokeDasharray="5 4" />
        <text x={275} y={168} textAnchor="middle" style={{ ...small, fill: "#dc2626", opacity: 1 }}>
          Under-temperature milk diverted back — never forward
        </text>
      </svg>
    </DiagramFrame>
  );
}

export function CipCycleDiagram() {
  const steps: [string, string][] = [
    ["Pre-rinse", "water"],
    ["Caustic", "1–2% NaOH"],
    ["Rinse", "water"],
    ["Acid", "0.5–1% HNO₃"],
    ["Rinse", "water"],
    ["Sanitise", "hot water / PAA"],
  ];
  return (
    <DiagramFrame
      title="CIP Cycle — TACT Principle"
      caption="Cleaning depends on Time, Action (flow/turbulence), Concentration and Temperature. Each step is verified by conductivity, temperature and flow before the next step starts."
    >
      <svg viewBox="0 0 640 170" className="h-auto w-full max-w-[640px] text-slate-700" role="img" aria-label="CIP cycle diagram">
        {steps.map(([t, s], i) => (
          <g key={t}>
            <circle cx={58 + i * 106} cy={62} r={34} fill={i % 2 ? "#ccfbf1" : "#dbeafe"} stroke="#64748b" />
            <text x={58 + i * 106} y={58} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>{t}</text>
            <text x={58 + i * 106} y={74} textAnchor="middle" style={small}>{s}</text>
            {i < steps.length - 1 && (
              <path d={`M ${94 + i * 106} 62 L ${120 + i * 106} 62 M ${113 + i * 106} 55 L ${121 + i * 106} 62 L ${113 + i * 106} 69`} stroke="#475569" strokeWidth={2} fill="none" />
            )}
          </g>
        ))}
        <text x={320} y={132} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>
          TACT = Time · Action · Concentration · Temperature
        </text>
        <text x={320} y={150} textAnchor="middle" style={small}>
          Verify: conductivity + temperature + flow ≥1.5 m/s in pipes
        </text>
      </svg>
    </DiagramFrame>
  );
}

export function HaccpDecisionTreeDiagram() {
  const diamond = (cy: number, text: string) => (
    <g key={text}>
      <polygon points={`220,${cy - 26} 330,${cy} 220,${cy + 26} 110,${cy}`} fill="#fef3c7" stroke="#d97706" />
      <text x={220} y={cy + 4} textAnchor="middle" style={{ ...label, fontWeight: 600 }}>{text}</text>
    </g>
  );
  return (
    <DiagramFrame
      title="HACCP Decision Tree (simplified)"
      caption="Answer each question for every significant hazard at every step. Pasteurisation passes as a CCP; chilling only slows growth, so it is managed as an oPRP with monitoring."
    >
      <svg viewBox="0 0 560 330" className="h-auto w-full max-w-[560px] text-slate-700" role="img" aria-label="HACCP decision tree diagram">
        {diamond(40, "Q1 Control measure exists?")}
        <text x={340} y={36} style={label}>No → modify step / process</text>
        <path d="M 220 66 L 220 92" stroke="#475569" strokeWidth={2} />
        <text x={228} y={84} style={small}>Yes</text>
        {diamond(120, "Q2 Step designed to eliminate hazard?")}
        <path d="M 330 120 L 400 120" stroke="#16a34a" strokeWidth={2} />
        <rect x={402} y={100} width={130} height={40} rx={10} fill="#dcfce7" stroke="#16a34a" />
        <text x={467} y={124} textAnchor="middle" style={{ ...label, fontWeight: 800, fill: "#166534" }}>Yes → CCP</text>
        <path d="M 220 146 L 220 172" stroke="#475569" strokeWidth={2} />
        <text x={228} y={164} style={small}>No</text>
        {diamond(200, "Q3 Contamination could exceed limit?")}
        <text x={340} y={196} style={label}>No → not a CCP</text>
        <path d="M 220 226 L 220 252" stroke="#475569" strokeWidth={2} />
        <text x={228} y={244} style={small}>Yes</text>
        {diamond(280, "Q4 Later step eliminates it?")}
        <text x={340} y={276} style={label}>Yes → not CCP here</text>
        <text x={220} y={322} textAnchor="middle" style={{ ...label, fontWeight: 800, fill: "#b91c1c" }}>
          No → CCP at this step
        </text>
      </svg>
    </DiagramFrame>
  );
}

// ── Shared helpers for the diagram set below ──────────────────────────────
type Step = [string, string, string];
function FlowDiagram({ title, caption, steps, note }: { title: string; caption: string; steps: Step[]; note?: string }) {
  const w = 104, gap = 14, total = steps.length * w + (steps.length - 1) * gap + 16;
  return (
    <DiagramFrame title={title} caption={caption}>
      <svg viewBox={`0 0 ${total} ${note ? 150 : 122}`} className="h-auto w-full text-slate-700" style={{ maxWidth: total }} role="img" aria-label={title}>
        {steps.map(([t, s, fill], i) => {
          const x = 8 + i * (w + gap);
          return (
            <g key={t}>
              <rect x={x} y={34} width={w} height={58} rx={10} fill={fill} stroke="#94a3b8" />
              <text x={x + w / 2} y={58} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>{t}</text>
              <text x={x + w / 2} y={76} textAnchor="middle" style={small}>{s}</text>
              {i < steps.length - 1 && (
                <path d={`M ${x + w + 1} 63 L ${x + w + gap - 1} 63 M ${x + w + gap - 8} 56 L ${x + w + gap - 1} 63 L ${x + w + gap - 8} 70`} stroke="#475569" strokeWidth={2} fill="none" />
              )}
            </g>
          );
        })}
        {note && <text x={total / 2} y={124} textAnchor="middle" style={{ ...small, fontWeight: 600 }}>{note}</text>}
      </svg>
    </DiagramFrame>
  );
}

export function FatGlobuleDiagram() {
  return (
    <DiagramFrame title="Milk Fat Globule — Structure" caption="Each globule is a triglyceride core wrapped in the milk fat globule membrane (MFGM). Homogenisation breaks globules smaller and new membrane material must cover the extra surface.">
      <svg viewBox="0 0 460 215" className="h-auto w-full max-w-[560px] text-slate-700" role="img" aria-label="Milk fat globule diagram">
        <circle cx={150} cy={105} r={78} fill="#fef3c7" stroke="#d97706" strokeWidth={3} />
        <circle cx={150} cy={105} r={62} fill="#fde68a" stroke="#f59e0b" strokeDasharray="4 3" />
        {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return <circle key={i} cx={150 + Math.cos(a) * 70} cy={105 + Math.sin(a) * 70} r={5} fill="#b45309" />; })}
        <text x={150} y={100} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>Triglyceride core</text>
        <text x={150} y={118} textAnchor="middle" style={small}>liquid + solid fat</text>
        <line x1={205} y1={48} x2={258} y2={36} stroke="currentColor" />
        <text x={262} y={34} style={label}>MFGM membrane</text>
        <text x={262} y={50} style={small}>phospholipids + proteins</text>
        <line x1={212} y1={140} x2={258} y2={150} stroke="currentColor" />
        <text x={262} y={148} style={label}>Typical size 1–10 µm</text>
        <text x={262} y={164} style={small}>smaller after homogenisation</text>
      </svg>
    </DiagramFrame>
  );
}

export function GerberButyrometerDiagram() {
  return (
    <DiagramFrame title="Gerber Butyrometer — Reading the Fat Column" caption="After centrifuging, read the fat column from its lowest point to the top of the meniscus on the graduated neck. The scale reads fat % directly for the standard milk butyrometer.">
      <svg viewBox="0 0 460 240" className="h-auto w-full max-w-[520px] text-slate-700" role="img" aria-label="Gerber butyrometer diagram">
        <rect x={150} y={18} width={34} height={120} rx={6} fill="#fff7ed" stroke="#94a3b8" />
        <rect x={154} y={34} width={26} height={52} fill="#fbbf24" />
        {[0, 1, 2, 3, 4, 5].map((n) => (<g key={n}><line x1={184} y1={86 - n * 10} x2={198} y2={86 - n * 10} stroke="currentColor" /><text x={202} y={90 - n * 10} style={small}>{n}%</text></g>))}
        <path d="M150 138 L118 190 Q167 224 216 190 L184 138" fill="#dbeafe" stroke="#94a3b8" />
        <path d="M132 178 Q167 200 202 178 L196 192 Q167 210 138 192 Z" fill="#7c3aed" opacity={0.55} />
        <line x1={180} y1={60} x2={262} y2={48} stroke="currentColor" />
        <text x={266} y={46} style={label}>Fat column — read here</text>
        <line x1={196} y1={188} x2={262} y2={188} stroke="currentColor" />
        <text x={266} y={186} style={label}>Acid + milk + amyl alcohol</text>
        <text x={266} y={202} style={small}>centrifuge, then temper in water bath</text>
      </svg>
    </DiagramFrame>
  );
}

export function LactometerDiagram() {
  return (
    <DiagramFrame title="Lactometer — Corrected Lactometer Reading (CLR)" caption="Float the lactometer freely, read at the milk surface, note temperature, then correct to the calibration temperature. CLR feeds the SNF formula — a 1° error shifts SNF by about 0.25%.">
      <svg viewBox="0 0 460 240" className="h-auto w-full max-w-[520px] text-slate-700" role="img" aria-label="Lactometer diagram">
        <path d="M110 40 L118 210 Q170 226 222 210 L230 40" fill="#eff6ff" stroke="#94a3b8" />
        <rect x={112} y={86} width={116} height={118} fill="#ffffff" opacity={0.85} />
        <rect x={164} y={22} width={12} height={104} rx={5} fill="#fef3c7" stroke="#d97706" />
        {[24, 26, 28, 30, 32].map((n, i) => (<g key={n}><line x1={176} y1={80 - i * 13} x2={188} y2={80 - i * 13} stroke="currentColor" /><text x={192} y={84 - i * 13} style={small}>{n}</text></g>))}
        <ellipse cx={170} cy={150} rx={26} ry={34} fill="#fde68a" stroke="#d97706" />
        <text x={170} y={154} textAnchor="middle" style={small}>bulb</text>
        <line x1={228} y1={86} x2={268} y2={80} stroke="#dc2626" strokeWidth={2} />
        <text x={272} y={78} style={{ ...label, fill: "#dc2626" }}>Read at milk surface</text>
        <text x={272} y={110} style={label}>Record temperature</text>
        <text x={272} y={126} style={small}>correct to calibration temp.</text>
        <text x={272} y={152} style={label}>CLR → SNF calculation</text>
      </svg>
    </DiagramFrame>
  );
}

export function PearsonSquareDiagram() {
  return (
    <DiagramFrame title="Pearson Square — Standardisation" caption="Put the target fat in the centre, ingredient fats at the left corners, subtract diagonally (ignore the sign). The right-hand numbers are the parts of each ingredient to mix.">
      <svg viewBox="0 0 460 230" className="h-auto w-full max-w-[520px] text-slate-700" role="img" aria-label="Pearson square diagram">
        <rect x={150} y={35} width={160} height={160} fill="#eff6ff" stroke="#64748b" strokeWidth={2} />
        <line x1={150} y1={35} x2={310} y2={195} stroke="#94a3b8" strokeDasharray="5 4" />
        <line x1={310} y1={35} x2={150} y2={195} stroke="#94a3b8" strokeDasharray="5 4" />
        <circle cx={230} cy={115} r={30} fill="#fef3c7" stroke="#d97706" strokeWidth={2} />
        <text x={230} y={112} textAnchor="middle" style={{ ...label, fontWeight: 800 }}>Target</text>
        <text x={230} y={128} textAnchor="middle" style={small}>e.g. 4.5% fat</text>
        <text x={142} y={32} textAnchor="end" style={{ ...label, fontWeight: 700 }}>Cream 40%</text>
        <text x={142} y={212} textAnchor="end" style={{ ...label, fontWeight: 700 }}>Skim milk 0.1%</text>
        <text x={318} y={32} style={{ ...label, fontWeight: 700, fill: "#166534" }}>4.4 parts cream</text>
        <text x={318} y={212} style={{ ...label, fontWeight: 700, fill: "#166534" }}>35.5 parts skim</text>
        <text x={230} y={222} textAnchor="middle" style={small}>Subtract diagonally: |0.1 − 4.5| and |40 − 4.5|</text>
      </svg>
    </DiagramFrame>
  );
}

export function SeparatorDiagram() {
  return (
    <DiagramFrame title="Cream Separator — Disc Stack Bowl" caption="Milk enters the spinning bowl; denser skim milk moves outward through the disc stack while lighter cream moves inward. Discs shorten the settling distance, so separation is fast and sharp.">
      <svg viewBox="0 0 480 250" className="h-auto w-full max-w-[560px] text-slate-700" role="img" aria-label="Cream separator diagram">
        <path d="M190 30 L270 30 L310 150 Q230 205 150 150 Z" fill="#eff6ff" stroke="#64748b" strokeWidth={2} />
        {[0, 1, 2, 3, 4].map((i) => (<path key={i} d={`M ${185 + i * 4} ${78 + i * 16} L ${275 - i * 4} ${78 + i * 16}`} stroke="#38bdf8" strokeWidth={3} />))}
        <rect x={222} y={12} width={16} height={120} fill="#cbd5e1" stroke="#64748b" />
        <path d="M230 12 L230 4" stroke="#475569" strokeWidth={3} />
        <text x={238} y={20} style={label}>Milk in</text>
        <path d="M196 44 Q150 30 118 44" stroke="#d97706" strokeWidth={3} fill="none" />
        <text x={30} y={40} style={{ ...label, fill: "#b45309", fontWeight: 700 }}>Cream out</text>
        <path d="M268 44 Q330 30 366 48" stroke="#0284c7" strokeWidth={3} fill="none" />
        <text x={372} y={52} style={{ ...label, fill: "#0284c7", fontWeight: 700 }}>Skim out</text>
        <text x={330} y={120} style={label}>Disc stack</text>
        <line x1={278} y1={116} x2={326} y2={116} stroke="currentColor" />
        <text x={150} y={228} style={small}>Bowl spins at high speed — check bowl speed, feed rate and cream screw setting</text>
      </svg>
    </DiagramFrame>
  );
}

export function HomogenizerDiagram() {
  return (
    <DiagramFrame title="Homogeniser Valve — How Globules Break" caption="Milk is forced at high pressure through a narrow valve gap. Turbulence and cavitation shatter fat globules so cream no longer rises; the second stage breaks up clusters.">
      <svg viewBox="0 0 500 230" className="h-auto w-full max-w-[560px] text-slate-700" role="img" aria-label="Homogeniser valve diagram">
        <rect x={40} y={70} width={150} height={26} fill="#dbeafe" stroke="#64748b" />
        <rect x={40} y={124} width={150} height={26} fill="#dbeafe" stroke="#64748b" />
        <rect x={196} y={52} width={34} height={116} rx={8} fill="#94a3b8" stroke="#475569" />
        <rect x={236} y={96} width={120} height={28} fill="#fef3c7" stroke="#64748b" />
        {[58, 82, 106, 132, 158].map((x) => (<circle key={x} cx={x} cy={110} r={11} fill="#fbbf24" stroke="#d97706" />))}
        {[252, 272, 292, 312, 332].map((x) => (<g key={x}><circle cx={x} cy={104} r={4} fill="#fbbf24" stroke="#d97706" /><circle cx={x + 8} cy={118} r={4} fill="#fbbf24" stroke="#d97706" /></g>))}
        <path d="M52 110 L176 110" stroke="#475569" strokeWidth={2} markerEnd="url(#arr)" />
        <defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#475569" /></marker></defs>
        <text x={40} y={52} style={{ ...label, fontWeight: 700 }}>Large globules in</text>
        <text x={196} y={40} style={{ ...label, fontWeight: 700 }}>Valve gap</text>
        <text x={330} y={80} style={{ ...label, fontWeight: 700 }}>Fine globules out</text>
        <text x={40} y={196} style={small}>Typical two-stage pressures are set per product SOP — verify gauge and valve condition</text>
      </svg>
    </DiagramFrame>
  );
}

export function SprayDryerDiagram() {
  return (
    <DiagramFrame title="Spray Dryer — Concentrate to Powder" caption="Concentrated milk is atomised into hot air; droplets dry in seconds and powder falls to the cone while moist air leaves through the cyclone. Outlet temperature controls final moisture.">
      <svg viewBox="0 0 500 270" className="h-auto w-full max-w-[560px] text-slate-700" role="img" aria-label="Spray dryer diagram">
        <path d="M150 40 L320 40 L320 160 L235 230 L150 160 Z" fill="#fff7ed" stroke="#64748b" strokeWidth={2} />
        <rect x={222} y={14} width={26} height={34} fill="#94a3b8" stroke="#475569" />
        <text x={256} y={28} style={label}>Atomiser + concentrate</text>
        <path d="M90 70 L146 86" stroke="#dc2626" strokeWidth={4} />
        <text x={18} y={62} style={{ ...label, fill: "#b91c1c", fontWeight: 700 }}>Hot air in</text>
        {[70, 95, 120].map((y, i) => (<g key={y}>{[185, 220, 255, 290].map((x) => (<circle key={x} cx={x + (i % 2) * 8} cy={y} r={4} fill="#f59e0b" />))}</g>))}
        <path d="M324 70 Q400 60 410 110" stroke="#0284c7" strokeWidth={3} fill="none" />
        <text x={386} y={52} style={{ ...label, fill: "#0284c7", fontWeight: 700 }}>Moist air out</text>
        <text x={386} y={68} style={small}>to cyclone</text>
        <path d="M235 230 L235 252" stroke="#d97706" strokeWidth={5} />
        <text x={246} y={252} style={{ ...label, fill: "#b45309", fontWeight: 700 }}>Powder out</text>
        <text x={150} y={196} style={small}>Drying chamber</text>
      </svg>
    </DiagramFrame>
  );
}

export function MembraneSpectrumDiagram() {
  const rows: [string, string, number, string][] = [
    ["MF Microfiltration", "bacteria, fat globules", 420, "#dbeafe"],
    ["UF Ultrafiltration", "proteins retained", 330, "#ccfbf1"],
    ["NF Nanofiltration", "lactose, divalent salts", 240, "#fef3c7"],
    ["RO Reverse osmosis", "water only passes", 150, "#fee2e2"],
  ];
  return (
    <DiagramFrame title="Membrane Filtration — MF / UF / NF / RO" caption="As pore size falls, smaller components are retained. Whey UF concentrates protein (WPC/WPI); RO removes water for concentration and water reuse.">
      <svg viewBox="0 0 560 220" className="h-auto w-full max-w-[600px] text-slate-700" role="img" aria-label="Membrane filtration spectrum diagram">
        {rows.map(([t, s, w, fill], i) => (
          <g key={t}>
            <rect x={10} y={18 + i * 46} width={w} height={34} rx={8} fill={fill} stroke="#94a3b8" />
            <text x={22} y={40 + i * 46} style={{ ...label, fontWeight: 700 }}>{t}</text>
            <text x={w + 22} y={40 + i * 46} style={small}>{s}</text>
          </g>
        ))}
        <text x={10} y={212} style={small}>Pore size decreases downward → higher pressure, finer separation</text>
      </svg>
    </DiagramFrame>
  );
}

export function PaneerFlowDiagram() {
  return <FlowDiagram title="Paneer Making — Process Flow" caption="Acid coagulation at high temperature gives paneer its firm, sliceable body. Pressing and chilled-water soaking set texture and yield — record both." note="Check: milk quality → coagulation temp. → pressing time → chilled soaking → packing" steps={[["Standardise", "fat / SNF", "#dbeafe"], ["Heat", "≈90 °C", "#fee2e2"], ["Coagulate", "citric acid", "#fef3c7"], ["Drain whey", "muslin cloth", "#ccfbf1"], ["Press", "shape + firm", "#ede9fe"], ["Chill & pack", "cold water", "#dcfce7"]]} />;
}

export function ButterPhaseDiagram() {
  return <FlowDiagram title="Butter Churning — Phase Inversion" caption="Churning breaks the fat globule membrane; fat clumps into butter grains and the emulsion flips from oil-in-water (cream) to water-in-oil (butter), releasing buttermilk." note="Watch: cream ripening, churning temperature and washing decide texture and keeping quality" steps={[["Cream", "oil-in-water", "#fef3c7"], ["Age / ripen", "flavour", "#ffedd5"], ["Churn", "globules break", "#fee2e2"], ["Butter grains", "+ buttermilk", "#fde68a"], ["Wash & work", "moisture set", "#ccfbf1"], ["Butter", "water-in-oil", "#fef9c3"]]} />;
}

export function IceCreamOverrunDiagram() {
  return (
    <DiagramFrame title="Ice Cream Freezer — Overrun" caption="The scraped-surface freezer freezes and whips air in at the same time. Overrun is the volume increase from incorporated air — it decides body, cost and melting behaviour.">
      <svg viewBox="0 0 520 230" className="h-auto w-full max-w-[560px] text-slate-700" role="img" aria-label="Ice cream overrun diagram">
        <rect x={60} y={90} width={110} height={100} rx={8} fill="#dbeafe" stroke="#64748b" />
        <text x={115} y={82} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>Mix 1 L</text>
        <path d="M182 140 L238 140 M228 132 L240 140 L228 148" stroke="#475569" strokeWidth={2} fill="none" />
        <text x={211} y={126} textAnchor="middle" style={small}>freeze + whip</text>
        <rect x={252} y={40} width={110} height={150} rx={8} fill="#fce7f3" stroke="#64748b" />
        {[70, 100, 130, 160].map((y) => [282, 312, 342].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r={7} fill="#ffffff" stroke="#f9a8d4" />))}
        <text x={307} y={32} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>Ice cream 1.8 L</text>
        <text x={386} y={100} style={label}>Air cells</text>
        <text x={386} y={124} style={{ ...label, fontWeight: 800, fill: "#be185d" }}>Overrun = 80%</text>
        <text x={386} y={142} style={small}>(1.8 − 1.0) / 1.0 × 100</text>
        <text x={60} y={216} style={small}>Example values only — set overrun per product standard and label declaration</text>
      </svg>
    </DiagramFrame>
  );
}

export function SerialDilutionDiagram() {
  return (
    <DiagramFrame title="Serial Dilution & Plate Count (SPC)" caption="Each tube dilutes the sample ten-fold. Plate the dilution expected to give 30–300 colonies, incubate, then multiply colonies by the dilution factor. TNTC = too numerous to count; TFTC = too few to count.">
      <svg viewBox="0 0 620 230" className="h-auto w-full max-w-[640px] text-slate-700" role="img" aria-label="Serial dilution diagram">
        {["10⁻¹", "10⁻²", "10⁻³", "10⁻⁴", "10⁻⁵"].map((d, i) => {
          const x = 50 + i * 92;
          return (
            <g key={d}>
              <path d={`M ${x} 50 L ${x + 8} 140 Q ${x + 30} 156 ${x + 52} 140 L ${x + 60} 50`} fill="#eff6ff" stroke="#64748b" />
              <rect x={x + 6} y={86} width={48} height={50} fill="#bfdbfe" opacity={0.8} />
              <text x={x + 30} y={172} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>{d}</text>
              {i < 4 && <path d={`M ${x + 62} 70 L ${x + 88} 70 M ${x + 80} 63 L ${x + 89} 70 L ${x + 80} 77`} stroke="#475569" strokeWidth={2} fill="none" />}
            </g>
          );
        })}
        <circle cx={560} cy={105} r={46} fill="#fff7ed" stroke="#d97706" strokeWidth={2} />
        {[[540, 88], [566, 80], [584, 102], [552, 118], [578, 126], [536, 128]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="#b45309" />)}
        <text x={560} y={172} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>Plate 30–300</text>
        <text x={310} y={208} textAnchor="middle" style={small}>1 mL into 9 mL diluent at each step · count × dilution factor = CFU/mL</text>
      </svg>
    </DiagramFrame>
  );
}

export function GrowthCurveDiagram() {
  return (
    <DiagramFrame title="Bacterial Growth Curve" caption="Chilling stretches the lag phase — that is why cold chain discipline buys shelf life. Once log phase starts, counts rise exponentially and quality falls fast.">
      <svg viewBox="0 0 560 260" className="h-auto w-full max-w-[600px] text-slate-700" role="img" aria-label="Bacterial growth curve diagram">
        <path d="M60 220 L520 220 M60 220 L60 30" stroke="#475569" strokeWidth={2} />
        <path d="M70 205 L150 200 Q230 190 300 110 Q350 55 420 52 L505 70" fill="none" stroke="#dc2626" strokeWidth={3} />
        <text x={105} y={232} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>Lag</text>
        <text x={255} y={232} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>Log</text>
        <text x={385} y={232} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>Stationary</text>
        <text x={480} y={232} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>Death</text>
        <text x={290} y={252} textAnchor="middle" style={small}>Time →</text>
        <text x={24} y={125} style={small} transform="rotate(-90 24 125)">Log count →</text>
        <text x={150} y={180} style={small}>adaptation</text>
        <text x={300} y={90} style={small}>exponential growth</text>
      </svg>
    </DiagramFrame>
  );
}

export function HplcFlowDiagram() {
  return <FlowDiagram title="HPLC System — Flow Path" caption="The pump pushes mobile phase through injector, column and detector. Compounds separate by retention time; identify peaks against standards, never by time alone." note="Check: degassing, column pressure trend, standard recovery and blank runs" steps={[["Solvent", "mobile phase", "#dbeafe"], ["Pump", "high pressure", "#ccfbf1"], ["Injector", "sample loop", "#fef3c7"], ["Column", "separation", "#ede9fe"], ["Detector", "UV / RI / FLD", "#fee2e2"], ["Data system", "peaks + report", "#dcfce7"]]} />;
}

export function AsepticCartonLayersDiagram() {
  const layers: [string, string, string][] = [
    ["Polyethylene", "moisture barrier", "#dbeafe"],
    ["Paperboard", "strength + shape", "#fef3c7"],
    ["Polyethylene", "bonding layer", "#dbeafe"],
    ["Aluminium foil", "light + oxygen barrier", "#e2e8f0"],
    ["Polyethylene", "bonding layer", "#dbeafe"],
    ["Polyethylene", "food-contact seal", "#dcfce7"],
  ];
  return (
    <DiagramFrame title="Aseptic Carton — Layer Structure" caption="Each layer has one job: paperboard gives strength, foil blocks light and oxygen, polyethylene seals and keeps moisture out. Damage any layer and shelf life falls.">
      <svg viewBox="0 0 560 250" className="h-auto w-full max-w-[600px] text-slate-700" role="img" aria-label="Aseptic carton layers diagram">
        {layers.map(([t, s, fill], i) => (
          <g key={i}>
            <rect x={60} y={16 + i * 36} width={260} height={30} fill={fill} stroke="#94a3b8" />
            <text x={74} y={36 + i * 36} style={{ ...label, fontWeight: 700 }}>{t}</text>
            <text x={336} y={36 + i * 36} style={small}>{s}</text>
          </g>
        ))}
        <text x={60} y={244} style={small}>Outside (top) → product side (bottom) · typical structure, varies by supplier</text>
      </svg>
    </DiagramFrame>
  );
}

export function RefrigerationCycleDiagram() {
  return (
    <DiagramFrame title="Refrigeration — Vapour-Compression Cycle" caption="The evaporator absorbs heat from milk or the cold room; the condenser rejects it outside. Watch suction/discharge pressures and superheat — they reveal charge and fouling problems early.">
      <svg viewBox="0 0 560 260" className="h-auto w-full max-w-[600px] text-slate-700" role="img" aria-label="Refrigeration cycle diagram">
        {([["Compressor", "vapour pressure ↑", 210, 18, "#fee2e2"], ["Condenser", "heat rejected out", 400, 100, "#ffedd5"], ["Expansion valve", "pressure drops", 210, 186, "#fef3c7"], ["Evaporator", "heat absorbed", 20, 100, "#dbeafe"]] as const).map(([t, s, x, y, fill]) => (
          <g key={t}>
            <rect x={x} y={y} width={140} height={54} rx={10} fill={fill} stroke="#94a3b8" />
            <text x={x + 70} y={y + 24} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>{t}</text>
            <text x={x + 70} y={y + 42} textAnchor="middle" style={small}>{s}</text>
          </g>
        ))}
        <path d="M350 45 L452 45 L452 96 M444 86 L452 97 L460 86" stroke="#475569" strokeWidth={2} fill="none" />
        <path d="M452 154 L452 213 L354 213 M364 205 L353 213 L364 221" stroke="#475569" strokeWidth={2} fill="none" />
        <path d="M210 213 L90 213 L90 158 M82 168 L90 157 L98 168" stroke="#475569" strokeWidth={2} fill="none" />
        <path d="M90 100 L90 45 L206 45 M196 37 L207 45 L196 53" stroke="#475569" strokeWidth={2} fill="none" />
        <text x={280} y={130} textAnchor="middle" style={small}>Refrigerant circulates continuously</text>
      </svg>
    </DiagramFrame>
  );
}

export function EtpFlowDiagram() {
  return <FlowDiagram title="ETP — Effluent Treatment Flow" caption="Solids and fat are removed first, then microbes in the aeration tank consume dissolved organics (BOD). Clarified water is disinfected before discharge or reuse per consent conditions." note="Monitor: pH, BOD, COD, TSS and oil & grease at inlet and outlet" steps={[["Screening", "solids out", "#e2e8f0"], ["Equalisation", "flow + pH", "#dbeafe"], ["Fat trap / DAF", "oil removal", "#fef3c7"], ["Aeration", "BOD reduction", "#ccfbf1"], ["Clarifier", "sludge settle", "#ede9fe"], ["Disinfection", "discharge", "#dcfce7"]]} />;
}

export function ColdChainDiagram() {
  return <FlowDiagram title="Cold Chain — Farm to Consumer" caption="Every break in the chain shortens shelf life and cannot be undone by re-chilling. Log temperature at each hand-over, not only at dispatch." note="Rule: chill fast, keep cold, verify with records at every transfer" steps={[["Farm / BMC", "chill promptly", "#dbeafe"], ["Tanker", "insulated", "#ccfbf1"], ["Plant silo", "cold storage", "#fef3c7"], ["Processing", "pasteurise", "#fee2e2"], ["Cold store", "FIFO dispatch", "#ede9fe"], ["Retail / home", "keep refrigerated", "#dcfce7"]]} />;
}

export function TraceabilityChainDiagram() {
  return <FlowDiagram title="Calibration Traceability Chain" caption="Every plant instrument must trace back through reference standards to national/international standards (SI). A break anywhere in the chain invalidates the measurement." note="Keep: certificates, due dates and uncertainty at every level" steps={[["SI units", "definition", "#ede9fe"], ["National lab", "NPL / NABL", "#dbeafe"], ["Reference std.", "accredited lab", "#ccfbf1"], ["Working std.", "plant master", "#fef3c7"], ["Instrument", "daily use", "#dcfce7"]]} />;
}

export function PdcaCycleDiagram() {
  const items: [string, string, number, number, string][] = [
    ["PLAN", "set objectives", 230, 16, "#dbeafe"],
    ["DO", "implement", 400, 108, "#ccfbf1"],
    ["CHECK", "audit + measure", 230, 200, "#fef3c7"],
    ["ACT", "correct + improve", 60, 108, "#fee2e2"],
  ];
  return (
    <DiagramFrame title="PDCA Cycle — Continual Improvement" caption="Audits live in CHECK, but value comes only when ACT closes findings and PLAN updates the system. Repeat the cycle — one audit alone improves nothing.">
      <svg viewBox="0 0 560 280" className="h-auto w-full max-w-[600px] text-slate-700" role="img" aria-label="PDCA cycle diagram">
        {items.map(([t, s, x, y, fill]) => (
          <g key={t}>
            <rect x={x} y={y} width={130} height={54} rx={12} fill={fill} stroke="#94a3b8" />
            <text x={x + 65} y={y + 24} textAnchor="middle" style={{ ...label, fontWeight: 800 }}>{t}</text>
            <text x={x + 65} y={y + 42} textAnchor="middle" style={small}>{s}</text>
          </g>
        ))}
        <path d="M364 43 L448 43 L448 104 M440 94 L448 105 L456 94" stroke="#475569" strokeWidth={2} fill="none" />
        <path d="M448 162 L448 227 L364 227 M374 219 L363 227 L374 235" stroke="#475569" strokeWidth={2} fill="none" />
        <path d="M230 227 L126 227 L126 166 M118 176 L126 165 L134 176" stroke="#475569" strokeWidth={2} fill="none" />
        <path d="M126 108 L126 43 L226 43 M216 35 L227 43 L216 51" stroke="#475569" strokeWidth={2} fill="none" />
      </svg>
    </DiagramFrame>
  );
}

export function VModelDiagram() {
  const left: [string, number][] = [["User requirements", 30], ["Design specification", 92], ["Installation (IQ)", 154]];
  const right: [string, number][] = [["Performance (PQ)", 30], ["Operational (OQ)", 92], ["Installation checks", 154]];
  return (
    <DiagramFrame title="Validation V-Model" caption="Each specification on the left is verified by a matching test on the right: IQ proves correct installation, OQ proves operation across ranges, PQ proves consistent product performance.">
      <svg viewBox="0 0 620 250" className="h-auto w-full max-w-[640px] text-slate-700" role="img" aria-label="Validation V-model diagram">
        {left.map(([t, y]) => (<g key={t}><rect x={20} y={y} width={180} height={42} rx={9} fill="#dbeafe" stroke="#94a3b8" /><text x={110} y={y + 26} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>{t}</text></g>))}
        {right.map(([t, y]) => (<g key={t}><rect x={420} y={y} width={180} height={42} rx={9} fill="#dcfce7" stroke="#94a3b8" /><text x={510} y={y + 26} textAnchor="middle" style={{ ...label, fontWeight: 700 }}>{t}</text></g>))}
        <path d="M110 196 L310 232 L510 196" stroke="#475569" strokeWidth={2} fill="none" strokeDasharray="5 4" />
        <text x={310} y={222} textAnchor="middle" style={small}>Build / install</text>
        {[51, 113, 175].map((y) => <line key={y} x1={204} y1={y} x2={416} y2={y} stroke="#cbd5e1" strokeDasharray="3 4" />)}
      </svg>
    </DiagramFrame>
  );
}

export function AdulterationFlowDiagram() {
  return <FlowDiagram title="Adulteration Testing — Screening to Confirmation" caption="Rapid screening tests are presumptive. A positive screen must be confirmed by the reference/confirmatory method before rejecting milk or reporting a result." note="Always run blank and positive controls with screening tests" steps={[["Sample", "representative", "#dbeafe"], ["Screening test", "rapid / kit", "#fef3c7"], ["Positive?", "repeat + control", "#fee2e2"], ["Confirmatory", "reference method", "#ede9fe"], ["Decision", "accept / reject", "#dcfce7"]]} />;
}

// ── Food Testing diagrams (2026-12-18) ──
function FoodFlowDiagram({title,caption,steps,color="#0284c7"}:{title:string;caption:string;steps:string[];color?:string}){
  const w=420, bw=88;
  return(<DiagramFrame title={title} caption={caption}>
    <svg viewBox={`0 0 ${w} 150`} className="h-auto w-full max-w-[560px] text-slate-700" role="img" aria-label={title}>
      {steps.map((s,i)=>{const x=8+i*(bw+14);return(<g key={i}>
        <rect x={x} y={45} width={bw} height={52} rx={10} fill="#f0f9ff" stroke={color} strokeWidth={1.6}/>
        <circle cx={x+bw/2} cy={32} r={11} fill={color}/><text x={x+bw/2} y={36} textAnchor="middle" fontSize={11} fill="#fff" fontWeight="bold">{i+1}</text>
        {s.split(" ").reduce<string[][]>((a,w2)=>{const last=a[a.length-1];if(last&& (last.join(" ")+" "+w2).length<=14)last.push(w2);else a.push([w2]);return a},[]).slice(0,3).map((line,j)=>(<text key={j} x={x+bw/2} y={66+j*14} textAnchor="middle" style={small}>{line.join(" ")}</text>))}
        {i<steps.length-1&&<path d={`M ${x+bw+2} 71 L ${x+bw+12} 71`} stroke={color} strokeWidth={2} markerEnd="url(#arr)"/>}
      </g>)})}
      <defs><marker id="arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill={color}/></marker></defs>
    </svg></DiagramFrame>);
}
export function SoxhletDiagram(){return <FoodFlowDiagram title="Soxhlet Fat Extraction — Apparatus Flow" caption="Solvent vapour condenses, siphons repeatedly through the thimble and carries dissolved fat to the flask. Evaporate solvent and weigh residue. Flammable solvent: heating mantle only, fume hood." steps={["Condenser cooling water","Extraction thimble + sample","Siphon arm cycles","Solvent flask + fat residue"]}/>}
export function KjeldahlDiagram(){return <FoodFlowDiagram title="Kjeldahl Protein — Digestion to Titration" caption="Organic nitrogen becomes ammonium sulphate on digestion, ammonia is distilled into boric acid and titrated with standard HCl. Protein = N x food-specific factor (6.25 general, 6.38 milk)." color="#7c3aed" steps={["H2SO4 digestion + catalyst","NaOH distillation of NH3","Boric acid receiver","HCl titration + blank"]}/>}
export function MuffleFurnaceDiagram(){return <FoodFlowDiagram title="Total Ash — Muffle Furnace at 550°C" caption="Organic matter burns away leaving mineral ash. Acid-insoluble ash after HCl boiling indicates sand/silica contamination. Cool in desiccator before weighing." color="#ea580c" steps={["Char sample gently","550°C to white ash","Desiccator cooling","Weigh ash / AIA"]}/>}
export function MoistureDiagram(){return <FoodFlowDiagram title="Moisture — Oven Drying & Karl Fischer" caption="Oven drying to constant mass suits most foods; Karl Fischer titration is specific for water in fatty, sugary or heat-sensitive products." color="#0891b2" steps={["Weigh sample dish","105°C / vacuum drying","Constant mass check","Moisture % + total solids"]}/>}
export function TitrationDiagram(){return <FoodFlowDiagram title="Titration Setup — Acidity, Salt, PV, FFA" caption="Burette delivers standard solution dropwise to the indicator end-point in a swirled conical flask. Blank correction and standardisation decide accuracy." color="#059669" steps={["Burette standard solution","Indicator end-point colour","Swirl conical flask","Titre minus blank"]}/>}
export function RefractometerDiagram(){return <FoodFlowDiagram title="Refractometer — Brix / Refractive Index" caption="Light bends at the prism-sample interface; scale reads sucrose-equivalent soluble solids (Brix) or refractive index at controlled temperature." color="#db2777" steps={["Clean prism + zero check","Sample film on prism","Light boundary reading","Temperature correction"]}/>}
export function PhMeterDiagram(){return <FoodFlowDiagram title="pH Meter — Glass Electrode Measurement" caption="Glass electrode potential varies with hydrogen-ion activity. Calibrate with pH 4/7/10 buffers bracketing the sample, rinse between readings." color="#4f46e5" steps={["Buffer calibration 4-7-10","Electrode in sample","Stable mV to pH","Rinse + store wet"]}/>}
export function WaterActivityDiagram(){return <FoodFlowDiagram title="Water Activity — Sealed Chamber Equilibrium" caption="Sample equilibrates with chamber air; aw = equilibrium RH/100. Lower aw slows mould, yeast and bacterial growth." color="#0d9488" steps={["Sample cup sealed","Vapour equilibrium 25°C","Dew point / RH sensor","aw = ERH / 100"]}/>}

// ── Microbiology diagrams (2026-12-19) ──
export function GramStainDiagram(){return <FoodFlowDiagram title="Gram Staining — Differential Stain Steps" caption="Crystal violet + iodine form a complex retained by thick Gram-positive peptidoglycan (purple). Alcohol washes it out of Gram-negative cells, which then take pink safranin. Over-decolourisation is the commonest error." color="#6d28d9" steps={["Crystal violet 1 min","Gram iodine 1 min","Alcohol decolourise","Safranin pink counterstain"]}/>}
export function StreakPlateDiagram(){return <FoodFlowDiagram title="Streak Plate — Quadrant Isolation" caption="Flame the loop between quadrants and streak into the previous sector only a few times. Dilution across quadrants yields single isolated colonies for pure culture and identification." color="#0891b2" steps={["Quadrant 1 heavy streak","Flame loop, quadrant 2","Flame loop, quadrant 3","Isolated colonies quadrant 4"]}/>}
export function AutoclaveDiagram(){return <FoodFlowDiagram title="Autoclave — Steam Sterilisation 121°C" caption="Saturated steam under pressure at 121°C for 15 min sterilises media and glassware. Air pockets, overloading and wrong cycle are the usual failure causes - use indicators and log every cycle." color="#dc2626" steps={["Load with steam space","121°C saturated steam","15 min holding time","Exhaust + dry + indicator"]}/>}
export function LaminarFlowDiagram(){return <FoodFlowDiagram title="Laminar Air Flow — Aseptic Work Zone" caption="HEPA-filtered laminar air protects plates and media during pouring, streaking and sampling. Work 15 cm inside, avoid blocking airflow, disinfect before and after use." color="#059669" steps={["HEPA filtered air","Disinfect work surface","Aseptic technique inside","UV / clean after work"]}/>}
export function IncubatorDiagram(){return <FoodFlowDiagram title="Incubator — Temperature Control for Counts" caption="Each count has a specified temperature: SPC 30-32°C, coliform 37°C, yeast/mould 25°C, psychrotrophs 6.5°C. Calibrated, mapped incubators with daily temperature records protect result validity." color="#d97706" steps={["Set method temperature","Calibrated thermometer","Daily record + alarm","Do not overload shelves"]}/>}
export function ColonyMorphologyDiagram(){return <FoodFlowDiagram title="Colony Morphology — Reading a Plate" caption="Record size, shape, margin, elevation, colour, texture and haemolysis/pigment. Typical morphology on selective media is presumptive - confirm before reporting a pathogen." color="#7c3aed" steps={["Size + shape + margin","Colour + pigment","Elevation + texture","Typical? Confirm isolate"]}/>}
