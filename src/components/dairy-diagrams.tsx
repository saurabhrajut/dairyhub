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
      <svg viewBox="0 0 360 215" className="h-auto w-full max-w-[520px] text-slate-700" role="img" aria-label="Casein micelle diagram">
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
