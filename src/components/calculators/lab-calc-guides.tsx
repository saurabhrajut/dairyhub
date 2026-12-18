"use client";
import { useLanguage } from "@/context/language-context";
import { localize } from "@/lib/hinglish";

/**
 * Phase 2 content-depth upgrade: explanation guides for Lab Calculations.
 * Additive only — calculator maths is unchanged. Every worked example below
 * was verified by independent calculation before being added.
 * Professional English, matching the app interface language.
 */

export type LabGuideKey =
  | "fat"
  | "snf"
  | "acidity"
  | "protein-casein"
  | "lactose"
  | "ash"
  | "moisture"
  | "specific-gravity"
  | "freezing-point";

interface LabGuide {
  title: string;
  formula: string;
  example: string;
  validRange: string;
  interpretation: string;
  commonErrors: string[];
  faqs?: { q: string; a: string }[];
}

export const LAB_GUIDES: Record<LabGuideKey, LabGuide> = {
  fat: {
    title: "Fat % — How to Read and Check the Result",
    formula:
      "Gerber method reads fat % directly from the butyrometer scale. Gravimetric (reference) check: Fat % = (weight of extracted fat ÷ weight of sample) × 100.",
    example:
      "Worked example (gravimetric): 10.0 g milk gives 0.45 g extracted fat → (0.45 ÷ 10.0) × 100 = 4.5% fat. A Gerber reading on the same milk should agree within about ±0.1%.",
    validRange:
      "Typical input/result range: skim milk below 0.5%, toned milk about 3.0%, cow milk roughly 3.5–4.5%, buffalo milk roughly 6–8%, cream 20–60%. A result far outside the product's expected band usually means a sampling or reading error, not a real value.",
    interpretation:
      "Fat is the main price and yield driver: it decides cream separation, paneer/cheese yield and standardisation quantities. Compare the result with the product standard and with the SNF result — fat normal but SNF low suggests added water or skim-milk blending.",
    commonErrors: [
      "Reading the butyrometer before it reaches the specified temperature, or reading the wrong meniscus edge.",
      "Non-representative sample — fat rises on standing, so mix the milk thoroughly before sampling.",
      "Wrong sample volume or acid strength in Gerber, which chars the sample and blurs the fat column.",
    ],
    faqs: [
      {
        q: "Why do Gerber and gravimetric fat results differ slightly?",
        a: "Gerber is a rapid volumetric method calibrated against the reference gravimetric method. Small differences (about ±0.1%) are normal; a larger gap points to temperature, acid strength or reading errors.",
      },
    ],
  },
  snf: {
    title: "SNF & Total Solids — Richmond's Formula Explained",
    formula:
      "Two formulas are offered in the app — select the one your plant/union applies: Richmond: SNF % = (CLR ÷ 4) + (0.21 × Fat %) + 0.36; Modified / Pricing: SNF % = (CLR ÷ 4) + (0.25 × Fat %) + 0.72. CLR is the temperature-corrected lactometer reading and Total Solids % = Fat % + SNF %. Calculators show both values side by side so the difference is always visible.",
    example:
      "Worked example: CLR = 28, Fat = 4.5% → SNF = (28 ÷ 4) + (0.21 × 4.5) + 0.36 = 7.00 + 0.945 + 0.36 = 8.31%. Total Solids = 4.5 + 8.31 = 12.81%.",
    validRange:
      "Typical cow milk SNF is about 8.5% and buffalo milk about 9.0–9.5%; CLR for normal milk is roughly 26–32 depending on species and fat. CLR must be corrected to the lactometer's calibration temperature before use.",
    interpretation:
      "SNF (protein + lactose + minerals) decides the second axis of milk payment and indicates added water: if fat is normal but SNF is low, suspect watering or skim blending. Confirm doubtful samples with freezing-point depression.",
    commonErrors: [
      "Using the raw lactometer reading without temperature correction — every degree of error shifts SNF.",
      "Reading the lactometer while it touches the cylinder wall or before foam settles.",
      "Mixing up Richmond factors between plants, which changes payment SNF without any real change in milk.",
    ],
    faqs: [
      {
        q: "Fat is normal but SNF is low. What does it mean?",
        a: "It usually indicates added water or blending with skim milk, because both dilute SNF. Confirm with freezing-point depression and a repeat lactometer reading at the correct temperature.",
      },
      {
        q: "Why does my plant's SNF differ from the app result?",
        a: "Different unions apply different SNF factors. DairyHub calculators offer both formulas — Richmond (0.21F + 0.36) and Modified / Pricing (0.25F + 0.72) — select the one your plant/union uses; the other value is shown alongside for comparison.",
      },
    ],
  },
  acidity: {
    title: "Titratable Acidity & pH — Interpretation Guide",
    formula:
      "Acidity (% lactic acid) = (9 × V × N) ÷ W, where V = volume of NaOH used (mL), N = normality of NaOH, W = weight of sample (g). The factor 9 comes from the equivalent weight of lactic acid (90) divided by 10.",
    example:
      "Worked example: 10 g milk needs 1.6 mL of 0.1 N NaOH → (9 × 1.6 × 0.1) ÷ 10 = 0.144% lactic acid — normal fresh milk.",
    validRange:
      "Fresh cow/buffalo milk is typically 0.13–0.17% lactic acid (pH about 6.6–6.8). Titrant volume should fall in a readable burette range; repeat with a smaller sample if acidity is very high, as in dahi/curd.",
    interpretation:
      "Rising acidity means bacterial growth and approaching souring — such milk fails alcohol/heat stability tests and is unfit for UHT or powder. Abnormally low acidity can indicate neutraliser addition and should trigger adulteration checks. pH and titratable acidity are related but not interchangeable: pH measures free hydrogen ions, acidity measures total acid including buffered salts and proteins.",
    commonErrors: [
      "Overshooting the phenolphthalein end-point (first permanent faint pink, about 30 seconds).",
      "Using NaOH that has absorbed CO₂ and lost strength — standardise it regularly.",
      "Reporting acidity without stating the basis (% lactic acid) or sample weight.",
    ],
    faqs: [
      {
        q: "Milk pH is normal but acidity is high — is that possible?",
        a: "Yes. Milk is buffered by proteins and phosphates, so titratable acidity can rise before pH falls sharply. Judge keeping quality by acidity together with alcohol and clot-on-boiling tests.",
      },
    ],
  },
  "protein-casein": {
    title: "Protein & Casein (Kjeldahl) — Calculation Guide",
    formula:
      "Nitrogen % = ((Vs − Vb) × N × 1.4007) ÷ W, where Vs = sample titre (mL), Vb = blank titre (mL), N = acid normality, W = sample weight (g). Protein % = Nitrogen % × 6.38 (milk protein factor). Casein is roughly 78–80% of total milk protein.",
    example:
      "Worked example: Vs = 9.45 mL, Vb = 0.50 mL, N = 0.1, W = 2.5 g → Nitrogen = ((9.45 − 0.50) × 0.1 × 1.4007) ÷ 2.5 = 0.501%. Protein = 0.501 × 6.38 = 3.20%. Estimated casein at 78% of protein ≈ 2.50%.",
    validRange:
      "Cow milk protein is typically 3.0–3.5% and buffalo milk 3.8–4.5%. Keep the titre in a readable range by adjusting sample weight; always run a blank with each batch.",
    interpretation:
      "Protein, and casein in particular, decides cheese and paneer yield. A normal fat with low protein suggests dilution; unusually high apparent protein with low casein ratio can indicate nitrogenous adulterants such as urea or melamine — confirm with specific tests, never on Kjeldahl alone.",
    commonErrors: [
      "Skipping the blank correction, which inflates nitrogen.",
      "Incomplete digestion (sample not fully clear) or ammonia loss during distillation.",
      "Using the general 6.25 factor instead of the milk factor 6.38.",
    ],
    faqs: [
      {
        q: "Why is the milk protein factor 6.38 and not 6.25?",
        a: "Milk proteins contain about 15.67% nitrogen, and 100 ÷ 15.67 ≈ 6.38. The 6.25 factor assumes 16% nitrogen and is used for many other foods.",
      },
    ],
  },
  lactose: {
    title: "Lactose — By Difference and Direct Methods",
    formula:
      "By difference: Lactose % ≈ Total Solids % − Fat % − Protein % − Ash %. Direct methods (polarimetry, enzymatic, HPLC) measure lactose itself and are preferred for specification work.",
    example:
      "Worked example: TS 13.0%, Fat 4.5%, Protein 3.2%, Ash 0.7% → Lactose ≈ 13.0 − 4.5 − 3.2 − 0.7 = 4.6%, typical for cow milk.",
    validRange:
      "Cow milk lactose is typically 4.6–4.9% and buffalo milk about 4.8–5.0%. By-difference values inherit the error of every other component, so treat them as estimates.",
    interpretation:
      "Lactose is the main osmotic component of milk, so it stays fairly constant even when fat varies; a clear drop suggests dilution or mastitic milk. In fermented products, falling lactose with rising acidity confirms culture activity.",
    commonErrors: [
      "Treating a by-difference value as exact — errors in TS, fat, protein and ash all accumulate in lactose.",
      "Forgetting minor components (citrate, non-protein nitrogen) included in the difference.",
    ],
  },
  ash: {
    title: "Ash % — Gravimetric Guide",
    formula: "Ash % = (weight of ash after ignition ÷ weight of sample) × 100.",
    example:
      "Worked example: 5.0 g milk solids sample leaves 0.035 g ash → (0.035 ÷ 5.0) × 100 = 0.70% ash, typical for milk.",
    validRange:
      "Milk ash is typically 0.65–0.75%. Ignite to constant weight at the method-specified temperature; overheating volatilises some salts and understates ash.",
    interpretation:
      "Ash represents total minerals. High ash with high acidity can indicate neutraliser (carbonate/bicarbonate) addition; low ash with low SNF supports a dilution finding. Always interpret ash with SNF and acidity together.",
    commonErrors: [
      "Weighing before the crucible cools in a desiccator — hot crucibles give unstable readings.",
      "Incomplete charring before ignition, causing spattering and sample loss.",
    ],
  },
  moisture: {
    title: "Moisture & Total Solids — Oven Method Guide",
    formula:
      "Total Solids % = (weight after drying ÷ sample weight) × 100. Moisture % = 100 − Total Solids %.",
    example:
      "Worked example: 5.0 g milk dries to 0.65 g → TS = (0.65 ÷ 5.0) × 100 = 13.0%, Moisture = 87.0%.",
    validRange:
      "Cow milk TS is roughly 12.5–13.5% and buffalo milk 16–17%. Dry to constant weight at the method temperature; two successive weighings should agree closely before accepting the result.",
    interpretation:
      "TS is the basis of yield and payment calculations. Cross-check oven TS against Fat + SNF from Richmond's formula — a large mismatch means one of the three measurements (fat, CLR, oven TS) needs repeating.",
    commonErrors: [
      "Case-hardening: a dried skin traps moisture inside, understating TS. Use sand/sea-sand dispersion where the method requires it.",
      "Removing samples early instead of drying to constant weight.",
    ],
  },
  "specific-gravity": {
    title: "Specific Gravity & Lactometer Reading",
    formula:
      "Specific gravity ≈ 1 + (CLR ÷ 1000). Example: CLR 28 → specific gravity ≈ 1.028. The reading must first be corrected to the lactometer's calibration temperature.",
    example:
      "Worked example: lactometer reads 27.4 at 2 °C above calibration temperature. With a correction of about +0.2 per °C, CLR ≈ 27.4 + 0.4 = 27.8, so specific gravity ≈ 1.028. Always use the correction table supplied with your lactometer.",
    validRange:
      "Normal milk specific gravity is about 1.028–1.032 (cow) and up to about 1.034 (buffalo), depending on fat and SNF. Fat lowers density while SNF raises it, so specific gravity alone never proves purity.",
    interpretation:
      "A low reading with normal fat suggests added water; a high reading with low fat suggests skimming. The dangerous case is water plus skimming together, which can give a near-normal reading — confirm with freezing-point depression.",
    commonErrors: [
      "Skipping temperature correction, the single largest source of lactometer error.",
      "Foam on the milk surface or the lactometer touching the cylinder wall.",
      "Using a lactometer calibrated for a different temperature than the correction table.",
    ],
  },
  "freezing-point": {
    title: "Freezing Point Depression & Added Water",
    formula:
      "Added water % ≈ ((reference freezing point − observed freezing point) ÷ reference freezing point) × 100, using signed values (both negative).",
    example:
      "Worked example: reference −0.540 °C, observed −0.486 °C → ((−0.540) − (−0.486)) ÷ (−0.540) × 100 = 10.0% added water.",
    validRange:
      "Genuine milk freezing point is typically around −0.525 to −0.565 °C depending on species and season; use your plant's established reference value for the milk pool being tested.",
    interpretation:
      "Freezing point is the most reliable routine test for added water because dissolved lactose and salts hold it nearly constant. A value moving toward 0 °C means dilution, even if fat and lactometer readings look normal after skimming.",
    commonErrors: [
      "Using a reference value from a different species/season than the sample.",
      "Testing sour milk — developed acidity depresses the freezing point and masks added water.",
      "Poor cryoscope calibration; verify with standard solutions before a testing session.",
    ],
    faqs: [
      {
        q: "Why is freezing point better than lactometer for added water?",
        a: "Skimming raises density and can hide watering from a lactometer, but it cannot restore the freezing point, which depends on dissolved lactose and salts diluted by the added water.",
      },
    ],
  },
};

export function LabCalcGuides({ keys }: { keys: LabGuideKey[] }) {
  const { language } = useLanguage(); const L=(x:string)=>localize(x,language);
  if (!keys.length) return null;
  return (
    <div className="mt-6 space-y-4">
      <h3 className="text-base font-bold text-slate-800">
        {language==='hi'?'Calculation Guide — Formula, Example aur Matlab':'Calculation Guide — Formula, Example & Interpretation'}
      </h3>
      {keys.map((key) => {
        const g = LAB_GUIDES[key];
        return (
          <section
            key={key}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <h4 className="font-bold text-slate-800">{L(g.title)}</h4>
            <p className="mt-2 text-sm text-slate-700">
              <strong>Formula:</strong> {L(g.formula)}
            </p>
            <p className="mt-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
              {L(g.example)}
            </p>
            <p className="mt-2 text-sm text-slate-700">
              <strong>Valid range:</strong> {L(g.validRange)}
            </p>
            <p className="mt-2 text-sm text-slate-700">
              <strong>Interpretation:</strong> {L(g.interpretation)}
            </p>
            <div className="mt-2 text-sm text-slate-700">
              <strong>Common errors:</strong>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {g.commonErrors.map((e) => (
                  <li key={e}>{L(e)}</li>
                ))}
              </ul>
            </div>
            {g.faqs?.length ? (
              <div className="mt-3 space-y-2">
                <p className="text-sm font-bold text-slate-800">
                  Frequently Asked Questions
                </p>
                {g.faqs.map((f) => (
                  <div key={L(f.q)} className="rounded-lg bg-slate-50 p-3">
                    <p className="text-sm font-semibold text-slate-800">{L(f.q)}</p>
                    <p className="mt-1 text-sm text-slate-700">{L(f.a)}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
