"use client";
import { useLanguage } from "@/context/language-context";
import { localize } from "@/lib/hinglish";
"use client";

// Original vs Adulterated test-tube visuals for every Adulteration test.
// Data-driven: one spec per existing test (matched by title keywords, both
// Hindi and English titles). Colours follow the result interpretation
// described in the section content itself (FSSAI/IS style screening tests).

type Effect =
  | "plain" | "ring" | "precipitate" | "foam" | "clot" | "layers"
  | "sediment" | "bubbles" | "gel" | "dots" | "turbid" | "column";

interface TubeSpec {
  match: string[];          // title keywords (lowercase, either language)
  test: string;             // short test/reagent label
  original: string;         // fill colour, original/pure sample
  originalLabel: string;
  adulterated: string;      // fill colour, positive/abnormal sample
  adulteratedLabel: string;
  effect?: Effect;          // visual effect on the adulterated tube
  caption: string;
}

const MILK = "#fdf6e3"; // creamy white milk

const SPECS: TubeSpec[] = [
  // ---- Platform tests ----
  { match: ["organoleptic", "sensory", "indriya"], test: "Sensory check", original: MILK, originalLabel: "Clean white, sweet smell", adulterated: "#f6d365", adulteratedLabel: "Off-colour / sour smell", caption: "Pure milk is clean white with a pleasant sweet odour. Blue, pink, brown or deep-yellow colour, or sour/putrid smell, means reject the can." },
  { match: ["clot on boiling", "cob", "ubalne"], test: "Clot on Boiling (COB)", original: MILK, originalLabel: "Smooth, no clot", adulterated: "#f3e5c3", adulteratedLabel: "Clots / flakes form", effect: "clot", caption: "Boil 5 ml milk. Pure milk stays smooth; clots or flakes on boiling show developed acidity — reject." },
  { match: ["alizarin"], test: "Alizarin-Alcohol", original: "#c9a0dc", originalLabel: "Lilac / light red = normal", adulterated: "#c98a2d", adulteratedLabel: "Yellow-brown = acidic", effect: "clot", caption: "Normal fresh milk gives a lilac/light-red colour with fine flakes absent. Yellow-brown with clots = high acidity; violet = alkaline/neutralizer." },
  { match: ["alcohol parikshan", "alcohol test"], test: "Alcohol test (68%)", original: MILK, originalLabel: "Smooth, no flakes", adulterated: "#f3e5c3", adulteratedLabel: "Flakes / clots on wall", effect: "clot", caption: "Mix equal milk + 68% alcohol. Pure stable milk stays smooth; flakes sticking to the tube wall show acidity or mineral imbalance." },
  { match: ["methylene blue", "mbrt", "neela rang"], test: "MBRT", original: "#3b82f6", adulterated: MILK, originalLabel: "Blue colour stays", adulteratedLabel: "Decolourised fast", caption: "Methylene blue stays blue in good milk. Fast decolourisation = high bacterial load and poor keeping quality." },
  { match: ["resazurin"], test: "Resazurin test", original: "#3b5bdb", originalLabel: "Blue (disc 6) = good", adulterated: "#f472b6", adulteratedLabel: "Pink → white = poor", caption: "Blue resazurin turns pink (resorufin) then colourless as bacteria reduce it. Pink/white within the test time = poor quality milk." },
  { match: ["somatic cell", "dmscc"], test: "DMSCC (microscope)", original: MILK, originalLabel: "Few cells seen", adulterated: "#e8dcc0", adulteratedLabel: "Many cells seen", effect: "dots", caption: "Under the microscope, few somatic cells = healthy udder. A dense field of cells indicates mastitis/infection." },
  { match: ["mastitis"], test: "CMT paddle test", original: "#b9a7e6", originalLabel: "Stays liquid", adulterated: "#8b7cc8", adulteratedLabel: "Thick gel forms", effect: "gel", caption: "California Mastitis Test reagent stays liquid with normal milk and forms a thick gel when somatic cells (mastitis) are high." },
  { match: ["phosphatase", "acidity aur", "acidity and"], test: "Acidity / Phosphatase", original: "#fde68a", originalLabel: "Faint pink end-point", adulterated: "#f59e0b", adulteratedLabel: "Yellow = phosphatase active", caption: "Titratable acidity ends at a faint pink (phenolphthalein). Yellow p-nitrophenol in the phosphatase test means under-pasteurised/raw milk." },
  { match: ["lactometer", "total solids", "himank", "freezing"], test: "Lactometer / Freezing point", original: MILK, originalLabel: "Normal reading (−0.54 °C)", adulterated: "#eaf6ff", adulteratedLabel: "Low reading = added water", effect: "layers", caption: "Added water lowers lactometer reading and pushes freezing point from about −0.54 °C towards 0 °C." },
  { match: ["sedimentation", "avsaadan", "dirt"], test: "Sedimentation test", original: MILK, originalLabel: "Clean bottom", adulterated: "#efe6cf", adulteratedLabel: "Dirt sediment settles", effect: "sediment", caption: "Pure milk leaves no sediment. Visible dirt/hair/sand at the bottom shows unhygienic handling." },
  { match: ["ph measurement", "ph maapna"], test: "pH measurement", original: "#a3d97e", originalLabel: "pH 6.6–6.8 normal", adulterated: "#f6c453", adulteratedLabel: "Low/high pH = abnormal", caption: "Fresh milk pH is 6.6–6.8. Lower = acidity developing; higher = mastitis or neutralizer addition." },
  { match: ["gerber", "fat content"], test: "Gerber fat test", original: "#fbbf24", originalLabel: "Clear fat column %", adulterated: "#fde68a", adulteratedLabel: "Low fat column", effect: "column", caption: "The golden fat column in the butyrometer reads fat %. A short column means low fat (skimming or watering)." },
  { match: ["turbidity"], test: "Turbidity test", original: "#fef9e7", originalLabel: "Clear whey = sterilised", adulterated: "#e5ddc8", adulteratedLabel: "Turbid whey = raw/under-heated", effect: "turbid", caption: "Clear filtrate after ammonium sulphate = properly sterilised milk. Turbidity means whey protein still present — under-heated." },
  // ---- Preservatives ----
  { match: ["neutralizer"], test: "Rosolic acid test", original: "#d9a05b", originalLabel: "Brownish = pure", adulterated: "#e11d48", adulteratedLabel: "Rose-red = neutralizer", caption: "Rosolic acid stays brownish in pure milk and turns rose-red when alkali neutralizers (NaOH, soda) are added." },
  { match: ["boric"], test: "Turmeric paper test", original: "#facc15", originalLabel: "Yellow paper unchanged", adulterated: "#b45309", adulteratedLabel: "Red-brown → blue-green", caption: "Boric acid turns turmeric paper red-brown (rosocyanine), which becomes dark blue-green with ammonia." },
  { match: ["formalin", "formaldehyde"], test: "Hehner test", original: MILK, originalLabel: "No violet ring", adulterated: "#f3e8ff", adulteratedLabel: "Violet ring at junction", effect: "ring", caption: "Layer concentrated H₂SO₄ under milk: a violet/purple ring at the junction confirms formalin." },
  { match: ["hydrogen peroxide", "h₂o₂", "h2o2"], test: "PPD / iodide test", original: "#fde68a", originalLabel: "No blue colour", adulterated: "#1d4ed8", adulteratedLabel: "Blue/indigo forms", caption: "Hydrogen peroxide oxidises p-phenylenediamine (or releases iodine) giving a blue/indigo colour. Pure milk stays unchanged." },
  { match: ["salicylic", "benzoic"], test: "Ferric chloride test", original: MILK, originalLabel: "No violet / precipitate", adulterated: "#7c3aed", adulteratedLabel: "Violet (salicylic) / salmon ppt (benzoic)", effect: "precipitate", caption: "FeCl₃ gives a violet complex with salicylic acid and a salmon-coloured precipitate with benzoic acid." },
  { match: ["hypochlorite", "chloramine"], test: "Starch-iodide test", original: MILK, originalLabel: "No blue-black", adulterated: "#1e3a8a", adulteratedLabel: "Blue-black forms", caption: "Hypochlorite releases iodine from KI, which forms a blue-black complex with starch." },
  { match: ["antibiotic"], test: "Microbial inhibition test", original: "#facc15", originalLabel: "Yellow = bacteria grew (normal)", adulterated: "#7c3aed", adulteratedLabel: "Stays purple = antibiotic", caption: "In normal milk test bacteria grow and turn bromocresol purple indicator yellow. If it stays purple, growth was inhibited by antibiotic residue." },
  { match: ["pesticide"], test: "GC/LC-MS/MS (lab test)", original: "#e0f2fe", originalLabel: "No peaks = residue-free", adulterated: "#bae6fd", adulteratedLabel: "Peaks = residue detected", effect: "dots", caption: "Pesticides have no reliable tube colour test — confirmation is by GC/LC-MS/MS in a lab against MRL limits." },
  // ---- Adulterants ----
  { match: ["cane sugar", "sucrose", "cheeni"], test: "Seliwanoff (resorcinol) test", original: MILK, originalLabel: "No red colour", adulterated: "#dc2626", adulteratedLabel: "Cherry-red forms", caption: "Added cane sugar with resorcinol + HCl on heating gives a cherry-red colour; pure milk stays unchanged." },
  { match: ["starch", "cereal flour", "anaaj"], test: "Iodine test", original: "#f59e0b", originalLabel: "Yellow-brown iodine only", adulterated: "#172554", adulteratedLabel: "Blue-black = starch", caption: "Iodine solution turns intense blue-black with starch/cereal flour. Pure milk shows only the iodine colour." },
  { match: ["cellulose"], test: "Iodine–ZnCl₂ test", original: "#f59e0b", originalLabel: "No blue/violet", adulterated: "#4c1d95", adulteratedLabel: "Blue/violet = cellulose", caption: "Swollen cellulose with iodine reagent gives a blue/violet colour." },
  { match: ["urea"], test: "DMAB test", original: "#fef9e7", originalLabel: "No yellow colour", adulterated: "#facc15", adulteratedLabel: "Distinct yellow = urea", caption: "DMAB reagent gives a distinct yellow complex with added urea in the clear filtrate; pure milk filtrate stays colourless." },
  { match: ["glucose", "dextrose"], test: "Barfoed / phosphomolybdic test", original: "#dbeafe", originalLabel: "Faint/no blue", adulterated: "#1e40af", adulteratedLabel: "Deep blue / brick-red ppt", effect: "precipitate", caption: "Added glucose rapidly reduces copper reagent (brick-red Cu₂O) and gives deep molybdenum blue; lactose in pure milk reacts only slowly." },
  { match: ["maltodextrin"], test: "Iodine test", original: "#f59e0b", originalLabel: "No red-brown", adulterated: "#92400e", adulteratedLabel: "Red-brown/chocolate", caption: "Maltodextrin's short chains give a red-brown/chocolate colour with iodine — different from starch blue-black." },
  { match: ["detergent"], test: "Methylene blue–chloroform test", original: "#93c5fd", originalLabel: "Blue stays in water layer", adulterated: "#2563eb", adulteratedLabel: "Blue moves to chloroform layer + foam", effect: "foam", caption: "Detergent carries methylene blue into the chloroform (lower) layer and gives persistent foam on shaking; pure milk keeps blue in the water layer." },
  { match: ["ammonium"], test: "Nessler's reagent test", original: "#fef9e7", originalLabel: "No precipitate", adulterated: "#d97706", adulteratedLabel: "Yellow-brown/orange ppt", effect: "precipitate", caption: "Nessler's reagent gives a yellow-brown to orange precipitate with ammonium salts (ammonium sulphate)." },
  { match: ["common salt", "namak", "nacl"], test: "Silver nitrate test", original: "#b91c1c", originalLabel: "Brick-red end-point appears", adulterated: "#facc15", adulteratedLabel: "Stays yellow = excess salt", caption: "With AgNO₃ + chromate indicator, pure milk quickly shows the brick-red end-point; added salt consumes Ag⁺ so yellow persists." },
  { match: ["vanaspati", "foreign fat", "videshi vasa"], test: "Baudouin test", original: "#fde68a", originalLabel: "No pink colour", adulterated: "#ec4899", adulteratedLabel: "Pink/crimson = vanaspati", caption: "Sesame oil in vanaspati with furfural + HCl gives a pink to crimson-red colour (Baudouin test)." },
  { match: ["mineral oil", "khanij tel"], test: "Saponification turbidity test", original: "#fef9e7", originalLabel: "Clear after saponification", adulterated: "#e7e0c8", adulteratedLabel: "Turbid = mineral oil", effect: "turbid", caption: "Milk fat saponifies to a clear solution; unsaponifiable mineral oil leaves persistent turbidity." },
  { match: ["animal body fat", "lard", "tallow", "shareer"], test: "Fat constants / crystal test", original: "#fbbf24", originalLabel: "Normal milk-fat profile", adulterated: "#f59e0b", adulteratedLabel: "Abnormal crystals/constants", effect: "layers", caption: "Lard/tallow change melting behaviour and fatty-acid profile of milk fat — confirmed by RM/Polenske values and GC in lab." },
  { match: ["pond water", "nitrate", "talaab"], test: "Diphenylamine test", original: MILK, originalLabel: "No blue colour", adulterated: "#2563eb", adulteratedLabel: "Intense blue = nitrates", caption: "Diphenylamine in conc. H₂SO₄ gives an intense blue with nitrates from pond/contaminated water." },
  { match: ["skimmed milk powder", "smp"], test: "Phosphomolybdic acid test", original: "#bbf7d0", originalLabel: "Greenish = fresh milk", adulterated: "#1d4ed8", adulteratedLabel: "Molybdenum blue = SMP", caption: "Heated SMP proteins expose reducing groups giving molybdenum blue; fresh milk stays greenish." },
  { match: ["soy"], test: "Urease / protein test", original: MILK, originalLabel: "No colour change", adulterated: "#f472b6", adulteratedLabel: "Pink (urease) = soy", caption: "Soy urease splits added urea, raising pH and turning phenol-red indicator pink." },
  { match: ["whey", "paneer mattha", "cheese whey"], test: "Ninhydrin (GMP) test", original: "#7c3aed", originalLabel: "Purple = normal", adulterated: "#b45309", adulteratedLabel: "Yellow-brown = cheese whey", caption: "Glycomacropeptide from cheese whey gives a yellow-brown ninhydrin colour instead of normal purple." },
  { match: ["gelatin"], test: "Picric acid test", original: "#fef9e7", originalLabel: "No precipitate", adulterated: "#facc15", adulteratedLabel: "Yellow precipitate = gelatin", effect: "precipitate", caption: "Picric acid precipitates gelatin as a yellow precipitate from the milk filtrate." },
];

export function getTubeSpec(title: string): TubeSpec | null {
  const t = title.toLowerCase();
  // Alizarin before alcohol, SMP/whey before generic words: order in SPECS handles it
  return SPECS.find((s) => s.match.some((m) => t.includes(m))) ?? null;
}

function Tube({ x, fill, effect, label, sub }: { x: number; fill: string; effect?: Effect; label: string; sub: string }) {
  const clipId = `tube-${x}-${fill.replace("#", "")}`;
  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <path d={`M ${x} 30 L ${x} 128 Q ${x} 146 ${x + 18} 146 Q ${x + 36} 146 ${x + 36} 128 L ${x + 36} 30 Z`} />
        </clipPath>
      </defs>
      {/* liquid */}
      <g clipPath={`url(#${clipId})`}>
        <rect x={x} y={58} width={36} height={90} fill={fill} />
        <ellipse cx={x + 18} cy={58} rx={18} ry={4} fill="#ffffff" opacity={0.55} />
        {effect === "ring" && <rect x={x} y={96} width={36} height={9} fill="#7c3aed" />}
        {effect === "layers" && <rect x={x} y={58} width={36} height={16} fill="#ffffff" opacity={0.65} />}
        {effect === "column" && <rect x={x + 10} y={58} width={16} height={34} fill="#d97706" />}
        {effect === "precipitate" && (
          <>
            <ellipse cx={x + 18} cy={140} rx={16} ry={7} fill="#00000022" />
            {[8, 15, 22, 28].map((dx, i) => (
              <circle key={i} cx={x + dx} cy={128 + (i % 2) * 8} r={2.4} fill="#00000033" />
            ))}
          </>
        )}
        {effect === "sediment" && <rect x={x} y={134} width={36} height={14} fill="#78716c" />}
        {effect === "clot" &&
          [[10, 74], [24, 88], [14, 106], [27, 120], [18, 132]].map(([dx, dy], i) => (
            <circle key={i} cx={x + dx} cy={dy} r={5.5} fill="#ffffff" stroke="#d6c9a8" />
          ))}
        {effect === "dots" &&
          [[9, 70], [20, 82], [28, 74], [12, 96], [24, 104], [16, 118], [29, 126], [10, 132]].map(([dx, dy], i) => (
            <circle key={i} cx={x + dx} cy={dy} r={2.6} fill="#57534e" />
          ))}
        {effect === "turbid" &&
          [[10, 72], [22, 90], [14, 110], [27, 124]].map(([dx, dy], i) => (
            <ellipse key={i} cx={x + dx} cy={dy} rx={9} ry={13} fill="#ffffff" opacity={0.5} />
          ))}
        {effect === "gel" && <path d={`M ${x} 58 Q ${x + 18} 44 ${x + 36} 58 L ${x + 36} 70 L ${x} 70 Z`} fill="#ffffff" opacity={0.45} />}
        {(effect === "foam" || effect === "bubbles") &&
          [[8, 52], [17, 46], [26, 52], [13, 40], [23, 38]].map(([dx, dy], i) => (
            <circle key={i} cx={x + dx} cy={dy} r={6 - (i % 3)} fill="#ffffff" stroke="#bae6fd" />
          ))}
      </g>
      {/* glass */}
      <path
        d={`M ${x - 3} 26 L ${x + 39} 26 M ${x} 26 L ${x} 128 Q ${x} 146 ${x + 18} 146 Q ${x + 36} 146 ${x + 36} 128 L ${x + 36} 26`}
        fill="none" stroke="#94a3b8" strokeWidth={2.4} strokeLinecap="round"
      />
      <line x1={x + 5} y1={38} x2={x + 5} y2={118} stroke="#ffffff" strokeWidth={3} opacity={0.7} strokeLinecap="round" />
      <text x={x + 18} y={164} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#334155">{label}</text>
      <text x={x + 18} y={178} textAnchor="middle" fontSize={9} fill="#64748b">
        {sub.length > 30 ? sub.slice(0, 30) + "…" : sub}
      </text>
    </g>
  );
}

export function AdulterationTubeVisual({ title }: { title: string }) {
  const { language } = useLanguage(); const L=(x:string)=>localize(x,language);
  const spec = getTubeSpec(title);
  if (!spec) return null;
  return (
    <figure className="my-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      <figcaption className="mb-1 text-sm font-bold text-slate-800">
        {language==='hi'?'Test Tube Result (natija) —':'Test Tube Result —'} {spec.test}
      </figcaption>
      <svg
        viewBox="0 0 340 188"
        className="mx-auto h-auto w-full max-w-[420px]"
        role="img"
        aria-label={`${spec.test}: original sample ${spec.originalLabel}, adulterated sample ${spec.adulteratedLabel}`}
      >
        <Tube x={62} fill={spec.original} label={language==='hi'?'✓ Original (asli)':'✓ Original'} sub={L(spec.originalLabel)} />
        <text x={170} y={96} textAnchor="middle" fontSize={13} fontWeight={800} fill="#94a3b8">vs</text>
        <Tube x={242} fill={spec.adulterated} effect={spec.effect} label={language==='hi'?'✗ Milawati':'✗ Adulterated'} sub={L(spec.adulteratedLabel)} />
      </svg>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">{L(spec.caption)}</p>
    </figure>
  );
}
