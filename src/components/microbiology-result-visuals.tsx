"use client";
import { useLanguage } from "@/context/language-context";
import { localize } from "@/lib/hinglish";
"use client";

// Positive vs Negative final-result visuals for Microbiology tests.
// Petri-dish pair (colonies / no growth, characteristic colony colours) or
// test-tube pair (turbidity, gas, colour change, clot, bubbles) per test.
// Colours follow standard selective/differential media reactions.

type Kind = "petri" | "tube";
type Effect = "colonies" | "halo" | "blackcentre" | "mould" | "swarm" | "turbid" | "gas" | "clot" | "bubbles" | "ring" | "sediment" | "plain";

interface Spec {
  kind: Kind;
  medium: string;
  agar?: string;          // petri agar colour
  colony?: string;        // colony colour (positive)
  effect?: Effect;
  posFill?: string;       // tube fill positive
  negFill?: string;       // tube fill negative
  posLabel: string;
  negLabel: string;
  caption: string;
}

const CREAM = "#fdf6e3";

const SPECS: Record<string, Spec> = {
  spc: { kind: "petri", medium: "Plate Count Agar, 30-32°C / 48-72 h", agar: "#fdeec9", colony: "#d97706", effect: "colonies", posLabel: "30-300 colonies = countable", negLabel: "No / very few colonies", caption: "Count plates with 30-300 colonies. CFU/ml = colonies x dilution factor. TNTC plate cannot be counted - use the next dilution." },
  coliform: { kind: "petri", medium: "VRBA, 37°C / 24 h (overlay)", agar: "#7f1d3a", colony: "#e11d48", effect: "halo", posLabel: "Pink-red colonies + bile precipitate halo", negLabel: "No pink-red colonies", caption: "Coliforms ferment lactose on Violet Red Bile Agar giving pink-red colonies surrounded by a reddish bile-precipitate zone. Confirm typical colonies if required." },
  coliform_mpn: { kind: "tube", medium: "MacConkey broth + Durham tube, 37°C / 24-48 h", posFill: "#facc15", negFill: "#a855f7", effect: "gas", posLabel: "Acid (yellow) + gas in Durham tube", negLabel: "Stays purple, no gas", caption: "Presumptive coliform: acid colour change with gas trapped in the inverted Durham tube. Read the MPN from the pattern of positive tubes." },
  ecoli: { kind: "petri", medium: "EMB / TBX agar, 37-44°C / 24 h", agar: "#3b0764", colony: "#065f46", effect: "halo", posLabel: "Dark colonies, green metallic sheen (EMB)", negLabel: "No typical colonies", caption: "E. coli gives dark purple-black colonies with a green metallic sheen on EMB, or blue-green colonies on TBX (beta-glucuronidase). Confirm with indole at 44°C." },
  yeast_mould: { kind: "petri", medium: "PDA / DRBC / YGC, 25°C / 3-5 days", agar: "#fef3c7", colony: "#57534e", effect: "mould", posLabel: "Cream yeast / fuzzy mould colonies", negLabel: "No yeast or mould growth", caption: "Yeasts form smooth cream colonies; moulds form fuzzy, spreading, often coloured colonies. Count separately and report as yeast count and mould count." },
  salmonella_testing: { kind: "petri", medium: "XLD agar, 37°C / 24 h (after enrichment)", agar: "#dc2626", colony: "#fca5a5", effect: "blackcentre", posLabel: "Red colonies with black centre (H2S)", negLabel: "No typical colonies", caption: "Salmonella on XLD: red/pink colonies with black centres from H2S production. Presumptive only - confirm biochemically/serologically. Report absent/present in 25 g." },
  listeria_testing: { kind: "petri", medium: "PALCAM / Oxford agar, 37°C / 24-48 h", agar: "#365314", colony: "#4d7c0f", effect: "halo", posLabel: "Grey-green colonies, black halo (aesculin)", negLabel: "No typical colonies", caption: "Listeria hydrolyses aesculin giving grey-green colonies with a black halo on PALCAM/Oxford. Confirm L. monocytogenes by haemolysis/CAMP or validated kit." },
  cronobacter: { kind: "petri", medium: "CCI chromogenic agar, 41.5°C / 24 h", agar: "#fef9c3", colony: "#0284c7", effect: "colonies", posLabel: "Blue-green colonies", negLabel: "No blue-green colonies", caption: "Cronobacter sakazakii forms blue-green colonies on chromogenic CCI agar after selective enrichment. Critical for powdered infant formula - absent in specified quantity." },
  staph_aureus: { kind: "petri", medium: "Baird-Parker agar, 37°C / 24-48 h", agar: "#fef3c7", colony: "#1c1917", effect: "halo", posLabel: "Black shiny colonies + clear halo", negLabel: "No typical colonies", caption: "S. aureus on Baird-Parker: black, shiny, convex colonies with a clear zone (lecithinase) and opaque ring. Confirm with coagulase test." },
  bacillus_cereus: { kind: "petri", medium: "MYP agar, 30°C / 24-48 h", agar: "#f9a8d4", colony: "#fda4af", effect: "halo", posLabel: "Pink colonies + white precipitate halo", negLabel: "No typical colonies", caption: "B. cereus does not ferment mannitol (pink colonies on MYP) and hydrolyses egg yolk giving a white precipitate halo around colonies." },
  clostridium: { kind: "tube", medium: "SPS / iron sulphite agar, anaerobic 37°C / 24-48 h", posFill: "#292524", negFill: "#fef3c7", effect: "plain", posLabel: "Black colonies/zone (FeS from sulphite)", negLabel: "No blackening", caption: "Sulphite-reducing clostridia reduce sulphite to sulphide, which reacts with iron to give black colonies/zone under anaerobic conditions." },
  enterobacteriaceae_count: { kind: "petri", medium: "VRBG agar, 37°C / 24 h (overlay)", agar: "#7f1d3a", colony: "#be123c", effect: "halo", posLabel: "Pink-red colonies + precipitate zone", negLabel: "No typical colonies", caption: "Enterobacteriaceae ferment glucose on VRBG giving pink-red colonies with a precipitate zone. A hygiene indicator for post-pasteurisation contamination." },
  pseudomonas: { kind: "petri", medium: "CFC / Cetrimide agar, 25-30°C / 48 h", agar: "#fef9c3", colony: "#65a30d", effect: "halo", posLabel: "Greenish colonies, fruity odour, pigment", negLabel: "No growth", caption: "Pseudomonas spp. grow on CFC/cetrimide agar, often producing green-blue pyocyanin pigment (P. aeruginosa) and fruity odour. Major refrigerated-milk spoiler." },
  lab_mrs: { kind: "petri", medium: "MRS agar, anaerobic/microaerophilic 30-37°C / 48-72 h", agar: "#fde68a", colony: "#ffffff", effect: "colonies", posLabel: "Small white/cream colonies", negLabel: "No LAB colonies", caption: "Lactic acid bacteria form small white to cream colonies on MRS (pH 5.7). Anaerobic incubation improves recovery of lactobacilli." },
  thermoduric: { kind: "petri", medium: "PCA after lab pasteurisation 63°C/30 min", agar: "#fdeec9", colony: "#b45309", effect: "colonies", posLabel: "Colonies survive lab pasteurisation", negLabel: "No survivors", caption: "Thermoduric count = organisms surviving laboratory pasteurisation (63°C, 30 min). High counts point to poor equipment hygiene and biofilms." },
  psychrotroph: { kind: "petri", medium: "PCA, 6.5°C / 10 days (or rapid 21°C method)", agar: "#fdeec9", colony: "#0369a1", effect: "colonies", posLabel: "Colonies grow at refrigeration temp", negLabel: "No cold growth", caption: "Psychrotrophs grow at refrigeration temperature and limit shelf life of pasteurised milk through heat-stable proteases/lipases." },
  spore_count: { kind: "petri", medium: "PCA after 80°C / 10 min heat shock", agar: "#fdeec9", colony: "#92400e", effect: "colonies", posLabel: "Colonies from heat-resistant spores", negLabel: "No spore survivors", caption: "Heat shock kills vegetative cells and activates spores. Colonies after incubation = aerobic spore count, important for UHT/sterilised products." },
  fermented_products: { kind: "petri", medium: "MRS (LAB) + VRBA (coliform) + PDA (Y&M)", agar: "#fde68a", colony: "#ffffff", effect: "colonies", posLabel: "LAB high, coliform/Y&M absent-low", negLabel: "Coliform or Y&M present = defect", caption: "Good dahi/yoghurt: high viable LAB count with coliforms absent and yeast/mould very low. Gas, whey separation or yeasty flavour signal contamination." },
  starter_cultures: { kind: "tube", medium: "Sterile milk activity test, incubation per culture", posFill: "#ffffff", negFill: "#fdf6e3", effect: "clot", posLabel: "Firm curd + acidity in standard time", negLabel: "Weak/no curd, slow acid = inactive", caption: "Active starter sets a firm curd and develops target acidity within the standard time. Slow activity suggests phage, antibiotics or old culture." },
  cream_analysis: { kind: "petri", medium: "PCA / VRBA on diluted cream", agar: "#fdeec9", colony: "#d97706", effect: "colonies", posLabel: "High count / coliform present", negLabel: "Low count, coliform absent", caption: "Cream concentrates bacteria from milk fat globules, so counts run higher than milk. Coliforms in pasteurised cream indicate post-process contamination." },
  mbrt: { kind: "tube", medium: "Methylene blue in milk, 37°C water bath", posFill: CREAM, negFill: "#2563eb", effect: "plain", posLabel: "Blue decolourised fast = poor milk", negLabel: "Blue colour retained = good milk", caption: "Bacterial enzymes reduce methylene blue to colourless. Longer reduction time = better milk: >5 h very good, <30 min very poor (grading per IS)." },
  resazurin_test: { kind: "tube", medium: "Resazurin in milk, 37°C, disc reading", posFill: "#f472b6", negFill: "#3b5bdb", effect: "plain", posLabel: "Pink/white (low disc) = poor milk", negLabel: "Blue (disc 6) = good milk", caption: "Resazurin blue -> pink resorufin -> colourless as bacteria reduce it. Compare with the standard disc in a comparator; lower disc number = poorer milk." },
  phosphatase: { kind: "tube", medium: "Disodium phenyl phosphate, 37°C", posFill: "#f59e0b", negFill: "#fef9e7", effect: "plain", posLabel: "Yellow = phosphatase active (raw/under-heated)", negLabel: "No yellow = properly pasteurised", caption: "Alkaline phosphatase is destroyed by correct pasteurisation. Yellow p-nitrophenol colour means raw milk admixture or under-pasteurisation." },
  drug_residues: { kind: "tube", medium: "Delvotest ampoule, 64°C incubation", posFill: "#7c3aed", negFill: "#facc15", effect: "plain", posLabel: "Stays purple = antibiotic present", negLabel: "Turns yellow = no antibiotic", caption: "Test bacteria grow and turn the indicator yellow in normal milk. Purple colour means growth inhibited by antibiotic residue - reject the milk." },
  dmscc: { kind: "tube", medium: "Stained smear under microscope", posFill: "#e8dcc0", negFill: CREAM, effect: "sediment", posLabel: "Many somatic cells = mastitis", negLabel: "Few cells = healthy udder", caption: "Direct microscopic somatic cell count: high SCC indicates mastitis and poor milk quality; count cells in calibrated fields and apply the microscope factor." },
  somatic_cell: { kind: "tube", medium: "CMT reagent paddle / DMSCC", posFill: "#8b7cc8", negFill: "#b9a7e6", effect: "clot", posLabel: "Thick gel = high SCC (mastitis)", negLabel: "Stays liquid = normal", caption: "CMT reagent gels with DNA from somatic cells. Gel thickness grades mastitis severity cow-side within seconds." },
  imvic: { kind: "tube", medium: "Indole / MR / VP / Citrate tubes", posFill: "#dc2626", negFill: "#f59e0b", effect: "ring", posLabel: "E. coli pattern ++-- (red ring, MR red)", negLabel: "Enterobacter pattern --++ (VP red, citrate blue)", caption: "IMViC differentiates faecal E. coli (Indole+, MR+, VP-, Citrate-) from environmental Enterobacter/Klebsiella (Indole-, MR-, VP+, Citrate+)." },
  gram_stain: { kind: "tube", medium: "Crystal violet - iodine - alcohol - safranin", posFill: "#6d28d9", negFill: "#ec4899", effect: "plain", posLabel: "Purple = Gram-positive", negLabel: "Pink/red = Gram-negative", caption: "Gram-positive cells retain crystal violet-iodine (purple) after alcohol decolourisation; Gram-negative cells lose it and take safranin (pink). First step of identification." },
  biochemical_tests: { kind: "tube", medium: "Catalase / Coagulase / Oxidase", posFill: "#fef9e7", negFill: "#fef9e7", effect: "bubbles", posLabel: "Bubbles (catalase+) / clot (coagulase+) / purple (oxidase+)", negLabel: "No bubbles / no clot / no colour", caption: "Catalase: instant O2 bubbles with H2O2. Coagulase: plasma clots (S. aureus). Oxidase: purple colour in seconds (Pseudomonas). Run positive/negative controls." },
  water_micro: { kind: "petri", medium: "Membrane filtration 100 ml, m-Endo / CCA", agar: "#fecdd3", colony: "#be123c", effect: "halo", posLabel: "Coliform/E. coli colonies on membrane", negLabel: "No colonies in 100 ml", caption: "Potable water must show zero E. coli/coliform in 100 ml by membrane filtration. Any typical colony = unsafe water, investigate and disinfect." },
  sterility_equipment: { kind: "petri", medium: "Swab rinse plated on PCA / contact plate", agar: "#fdeec9", colony: "#d97706", effect: "colonies", posLabel: "Many colonies per swab area", negLabel: "Nil/very low count = clean", caption: "Swab a defined area (e.g. 100 cm2), rinse in neutralising diluent and plate. High counts after CIP mean cleaning failure or biofilm." },
  sterility_bottles: { kind: "petri", medium: "Bottle rinse count on PCA", agar: "#fdeec9", colony: "#d97706", effect: "colonies", posLabel: "High colonies per bottle", negLabel: "Within limit per bottle", caption: "Rinse count estimates bacteria left in washed bottles. Compare with the plant/IS limit per bottle capacity; trend by washer pocket." },
  sterility_cans: { kind: "petri", medium: "Can rinse count on PCA", agar: "#fdeec9", colony: "#d97706", effect: "colonies", posLabel: "High colonies per can", negLabel: "Within limit per can", caption: "Rinse count of washed milk cans. Poor results trace to inadequate caustic strength, temperature or rinsing in can washing." },
  bacteriology_air: { kind: "petri", medium: "Settle plate (exposed PCA/PDA) or air sampler", agar: "#fdeec9", colony: "#78716c", effect: "mould", posLabel: "Many colonies incl. mould = poor air", negLabel: "Few colonies = controlled air", caption: "Settle plates exposed for a fixed time estimate airborne contamination in filling/packing areas. Mould colonies warn of product spoilage risk." },
  commercial_sterility: { kind: "tube", medium: "Incubated UHT pack 30/55°C, then pH + plating", posFill: "#fde68a", negFill: CREAM, effect: "clot", posLabel: "Swelling, souring, pH drop, growth = non-sterile", negLabel: "No change, no growth = commercially sterile", caption: "Incubate unopened packs, check swelling/leakage, pH shift and plate the contents. Any growth or acid drift = sterility failure, hold the batch." },
  media_prep: { kind: "petri", medium: "Sterility + growth promotion check plates", agar: "#fdeec9", colony: "#16a34a", effect: "colonies", posLabel: "Control strain grows well = media OK", negLabel: "No growth of control = media failed", caption: "Every media batch needs sterility check (uninoculated, no growth) and growth promotion with reference strains before use in testing." },
  milk_adulteration_tests: { kind: "tube", medium: "Platform screening tests", posFill: "#facc15", negFill: CREAM, effect: "plain", posLabel: "Colour reaction = adulterant suspected", negLabel: "No reaction = normal milk", caption: "Screening colour tests are presumptive. Confirm positives by the reference method before rejection or reporting." },
  atp_test: { kind: "tube", medium: "ATP swab + luminometer (RLU)", posFill: "#f59e0b", negFill: "#fef9e7", effect: "plain", posLabel: "High RLU = organic residue remains", negLabel: "Low RLU = surface clean", caption: "ATP bioluminescence gives a result in seconds for cleaning verification. RLU limits are instrument-specific - set by validation, not universal." },
  petrifilm: { kind: "petri", medium: "Petrifilm AC / CC, incubation per type", agar: "#fee2e2", colony: "#dc2626", effect: "halo", posLabel: "Red colonies (+ gas bubbles for coliform)", negLabel: "No red colonies", caption: "Petrifilm: red colonies are counted; coliform colonies also trap gas bubbles. Ready-to-use plates suit routine dairy QC." },
  pcr_screening: { kind: "tube", medium: "Real-time PCR amplification curve", posFill: "#22c55e", negFill: "#e2e8f0", effect: "plain", posLabel: "Amplification curve / Ct value = target DNA present", negLabel: "No amplification = target absent", caption: "PCR detects pathogen DNA within hours after enrichment. A Ct value with valid internal control = presumptive positive; culture confirmation per regulation." },
  direct_microscopic_count: { kind: "tube", medium: "Breed smear, stained, oil immersion", posFill: "#e8dcc0", negFill: CREAM, effect: "sediment", posLabel: "Dense bacteria per field = high load", negLabel: "Sparse fields = low load", caption: "Breed direct microscopic count estimates total bacteria (live + dead) within minutes. Useful for raw milk grading, not for pasteurised milk viability." },
};

const COLONY_POS: [number, number][] = [[-22,-14],[-8,-24],[10,-20],[24,-8],[-28,4],[-12,-2],[4,-6],[18,6],[-20,16],[-2,12],[14,20],[28,16],[0,26],[-30,-22],[30,-24]];

function Petri({ cx, spec, positive, label, sub }: { cx: number; spec: Spec; positive: boolean; label: string; sub: string }) {
  return (
    <g>
      <circle cx={cx} cy={78} r={56} fill="#e2e8f0" stroke="#94a3b8" strokeWidth={2} />
      <circle cx={cx} cy={78} r={48} fill={spec.agar ?? "#fdeec9"} stroke="#cbd5e1" />
      {positive && spec.effect !== "mould" && COLONY_POS.map(([dx, dy], i) => (
        <g key={i}>
          {(spec.effect === "halo") && <circle cx={cx + dx} cy={78 + dy} r={9} fill="#ffffff" opacity={0.45} />}
          <circle cx={cx + dx} cy={78 + dy} r={spec.effect === "swarm" ? 8 : 5} fill={spec.colony ?? "#d97706"} stroke="#00000022" />
          {spec.effect === "blackcentre" && <circle cx={cx + dx} cy={78 + dy} r={2.4} fill="#1c1917" />}
        </g>
      ))}
      {positive && spec.effect === "mould" && [[-18,-10],[12,-16],[-4,14],[22,10]].map(([dx, dy], i) => (
        <g key={i}>
          <circle cx={cx + dx} cy={78 + dy} r={15} fill={i % 2 ? "#a8a29e" : "#78716c"} opacity={0.55} />
          <circle cx={cx + dx} cy={78 + dy} r={8} fill={i % 2 ? "#57534e" : "#44403c"} opacity={0.8} />
          <circle cx={cx + dx} cy={78 + dy} r={3.5} fill="#292524" />
        </g>
      ))}
      {!positive && <text x={cx} y={83} textAnchor="middle" fontSize={11} fill="#94a3b8" fontWeight={700}>No growth</text>}
      <text x={cx} y={152} textAnchor="middle" fontSize={12} fontWeight={800} fill={positive ? "#b91c1c" : "#15803d"}>{label}</text>
      <text x={cx} y={167} textAnchor="middle" fontSize={8.6} fill="#64748b">{sub.length > 42 ? sub.slice(0, 42) + "…" : sub}</text>
    </g>
  );
}

function Tube({ x, fill, effect, positive, label, sub }: { x: number; fill: string; effect?: Effect; positive: boolean; label: string; sub: string }) {
  const clipId = `mt-${x}-${positive ? "p" : "n"}`;
  return (
    <g>
      <defs><clipPath id={clipId}><path d={`M ${x} 26 L ${x} 118 Q ${x} 136 ${x + 18} 136 Q ${x + 36} 136 ${x + 36} 118 L ${x + 36} 26 Z`} /></clipPath></defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x={x} y={54} width={36} height={84} fill={fill} />
        <ellipse cx={x + 18} cy={54} rx={18} ry={4} fill="#ffffff" opacity={0.55} />
        {positive && effect === "gas" && (<><rect x={x + 12} y={40} width={12} height={52} rx={6} fill="#ffffff" opacity={0.75} stroke="#94a3b8" /><circle cx={x + 18} cy={50} r={5} fill="#e0f2fe" stroke="#7dd3fc" /></>)}
        {positive && effect === "ring" && <rect x={x} y={54} width={36} height={9} fill="#dc2626" />}
        {positive && effect === "clot" && [[10,72],[24,88],[14,106],[26,120]].map(([dx,dy],i)=>(<circle key={i} cx={x+dx} cy={dy} r={6} fill="#ffffff" stroke="#d6c9a8" />))}
        {positive && effect === "bubbles" && [[8,50],[17,42],[26,50],[13,34],[23,32]].map(([dx,dy],i)=>(<circle key={i} cx={x+dx} cy={dy} r={6-(i%3)} fill="#ffffff" stroke="#bae6fd" />))}
        {positive && effect === "sediment" && [[9,70],[20,84],[28,74],[12,98],[24,108],[16,122]].map(([dx,dy],i)=>(<circle key={i} cx={x+dx} cy={dy} r={3} fill="#57534e" />))}
        {positive && effect === "turbid" && [[10,72],[22,92],[14,112]].map(([dx,dy],i)=>(<ellipse key={i} cx={x+dx} cy={dy} rx={9} ry={13} fill="#ffffff" opacity={0.5} />))}
      </g>
      <path d={`M ${x - 3} 22 L ${x + 39} 22 M ${x} 22 L ${x} 118 Q ${x} 136 ${x + 18} 136 Q ${x + 36} 136 ${x + 36} 118 L ${x + 36} 22`} fill="none" stroke="#94a3b8" strokeWidth={2.4} strokeLinecap="round" />
      <line x1={x + 5} y1={34} x2={x + 5} y2={110} stroke="#ffffff" strokeWidth={3} opacity={0.7} strokeLinecap="round" />
      <text x={x + 18} y={154} textAnchor="middle" fontSize={12} fontWeight={800} fill={positive ? "#b91c1c" : "#15803d"}>{label}</text>
      <text x={x + 18} y={168} textAnchor="middle" fontSize={8.6} fill="#64748b">{sub.length > 34 ? sub.slice(0, 34) + "…" : sub}</text>
    </g>
  );
}

export function MicrobiologyResultVisual({ testId, title }: { testId?: string; title: string }) {
  const { language } = useLanguage(); const L=(x:string)=>localize(x,language);
  const spec = (testId && SPECS[testId]) || null;
  if (!spec) return null;
  return (
    <figure className="my-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      <figcaption className="mb-1 text-sm font-bold text-slate-800">
        {language==='hi'?'Final Result (natija) — Positive vs Negative':'Final Result — Positive vs Negative'}
        <span className="block text-[11px] font-medium text-slate-500">{spec.medium}</span>
      </figcaption>
      <svg viewBox="0 0 340 176" className="mx-auto h-auto w-full max-w-[440px]" role="img"
        aria-label={`${title}: positive ${spec.posLabel}, negative ${spec.negLabel}`}>
        {spec.kind === "petri" ? (
          <>
            <Petri cx={86} spec={spec} positive label="✗ Positive" sub={L(spec.posLabel)} />
            <text x={170} y={84} textAnchor="middle" fontSize={13} fontWeight={800} fill="#94a3b8">vs</text>
            <Petri cx={254} spec={spec} positive={false} label="✓ Negative" sub={L(spec.negLabel)} />
          </>
        ) : (
          <>
            <Tube x={62} fill={spec.posFill ?? CREAM} effect={spec.effect} positive label="✗ Positive" sub={L(spec.posLabel)} />
            <text x={170} y={84} textAnchor="middle" fontSize={13} fontWeight={800} fill="#94a3b8">vs</text>
            <Tube x={242} fill={spec.negFill ?? CREAM} positive={false} label="✓ Negative" sub={L(spec.negLabel)} />
          </>
        )}
      </svg>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">{L(spec.caption)}</p>
    </figure>
  );
}
