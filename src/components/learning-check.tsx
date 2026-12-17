"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Reusable 5-question quiz + flashcards (no backend). Answers carry
// explanations so the check teaches, not just tests.

export type LearningTopic = "snf-clr" | "pasteurisation-haccp" | "adulteration";

type Question = {
  q: string;
  options: string[];
  answer: number;
  why: string;
};

type Deck = {
  title: string;
  questions: Question[];
  cards: [string, string][];
};

const DECKS: Record<LearningTopic, Deck> = {
  "snf-clr": {
    title: "SNF & CLR — Learning Check",
    questions: [
      {
        q: "CLR 28, Fat 4.5% — Richmond SNF (CLR/4 + 0.21F + 0.36) is?",
        options: ["7.85%", "8.31%", "8.85%", "9.10%"],
        answer: 1,
        why: "28/4 = 7.00; 0.21 × 4.5 = 0.945; + 0.36 → 8.305 ≈ 8.31%. The Modified/Pricing factor (0.25F + 0.72) would give 8.85%.",
      },
      {
        q: "A lactometer reading taken at 35 °C (calibrated at 27 °C) without correction will read…",
        options: ["Higher than true CLR", "Lower than true CLR", "Exactly true CLR", "Zero"],
        answer: 1,
        why: "Warm milk is less dense, so the lactometer sinks more and reads low. Correct the reading for temperature before calculating SNF.",
      },
      {
        q: "Added water in milk typically causes CLR and SNF to…",
        options: ["Both rise", "CLR falls, SNF falls", "CLR rises, SNF falls", "No change"],
        answer: 1,
        why: "Water dilutes solids: density (CLR) drops and SNF drops. Freezing-point depression also moves towards 0 °C.",
      },
      {
        q: "Total Solids (TS) is calculated as…",
        options: ["Fat − SNF", "Fat + SNF", "CLR ÷ 4", "SNF − protein"],
        answer: 1,
        why: "TS% = Fat% + SNF%. Example: 4.5% fat + 8.31% SNF = 12.81% TS.",
      },
      {
        q: "Why do two SNF formulas give different payment results?",
        options: [
          "One is always wrong",
          "Different fat factors/constants reflect different union/plant conventions",
          "CLR changes with formula",
          "Fat% changes with formula",
        ],
        answer: 1,
        why: "Richmond (0.21F + 0.36) and Modified/Pricing (0.25F + 0.72) are conventions. Always use the factor your union/plant payment chart specifies — DairyHub now lets you select either.",
      },
    ],
    cards: [
      ["Richmond formula", "SNF% = CLR/4 + 0.21 × Fat% + 0.36"],
      ["Modified / Pricing formula", "SNF% = CLR/4 + 0.25 × Fat% + 0.72"],
      ["CLR", "Corrected Lactometer Reading — density reading corrected to calibration temperature (usually 27 °C)."],
      ["TS", "Total Solids = Fat% + SNF%."],
      ["Added water sign", "Low CLR + low SNF + freezing point near 0 °C."],
    ],
  },
  "pasteurisation-haccp": {
    title: "Pasteurisation & HACCP — Learning Check",
    questions: [
      {
        q: "Standard HTST pasteurisation of milk is…",
        options: ["63 °C / 30 min", "72 °C / 15 s", "85 °C / 5 s", "100 °C / 1 s"],
        answer: 1,
        why: "HTST = at least 72 °C for 15 seconds. 63 °C/30 min is LTLT (batch) pasteurisation.",
      },
      {
        q: "The flow diversion valve (FDV) forwards milk only when…",
        options: [
          "Flow is maximum",
          "Temperature is at/above the set point",
          "Tank is full",
          "Operator presses forward",
        ],
        answer: 1,
        why: "Below set-point temperature the FDV diverts milk back to the balance tank; only compliant milk goes forward to cooling.",
      },
      {
        q: "Why is pasteurisation a CCP but chilling an oPRP?",
        options: [
          "Chilling is cheaper",
          "Pasteurisation eliminates vegetative pathogens; chilling only slows growth",
          "Chilling has no monitoring",
          "Pasteurisation needs no records",
        ],
        answer: 1,
        why: "Decision-tree test: the step is specifically designed to eliminate the hazard and no later step does it → CCP.",
      },
      {
        q: "Alkaline phosphatase test after pasteurisation should be…",
        options: ["Strongly positive", "Negative", "Not applicable", "Positive only in winter"],
        answer: 1,
        why: "Phosphatase is inactivated at pasteurisation temperature; a negative result verifies adequate heat treatment.",
      },
      {
        q: "A CCP deviation record must show…",
        options: [
          "Only the date",
          "Monitoring result, corrective action and product disposition",
          "Operator name only",
          "Nothing if product was sold",
        ],
        answer: 1,
        why: "Auditors check what happened to the affected product. If it is not recorded, it is treated as not done.",
      },
    ],
    cards: [
      ["HTST", "≥72 °C for 15 s, then rapid cooling to ≤4 °C."],
      ["FDV", "Flow Diversion Valve — diverts under-temperature milk back; forwards only compliant milk."],
      ["CCP", "Critical Control Point — step where control is essential to prevent/eliminate a hazard."],
      ["oPRP", "Operational prerequisite programme — e.g. chilling, monitored but not a CCP."],
      ["Phosphatase", "Enzyme inactivated by pasteurisation; negative test verifies heat treatment."],
    ],
  },
  adulteration: {
    title: "Adulteration Detection — Learning Check",
    questions: [
      {
        q: "Urea adulteration in milk is detected to raise which reading?",
        options: ["Fat%", "SNF/protein (nitrogen) reading", "Colour", "Acidity"],
        answer: 1,
        why: "Urea adds nitrogen, inflating apparent protein/SNF in nitrogen-based estimation — it does not add real milk solids.",
      },
      {
        q: "A positive rapid test should be followed by…",
        options: [
          "Immediate payment deduction without record",
          "Confirmatory test and documented sampling",
          "Mixing with good milk",
          "Ignoring if fat is normal",
        ],
        answer: 1,
        why: "Rapid tests screen; confirmation + chain-of-custody sampling protect both farmer and dairy in disputes.",
      },
      {
        q: "Neutralisers (e.g. soda) are added to mask…",
        options: ["Low fat", "Developed acidity / souring", "High CLR", "Colour"],
        answer: 1,
        why: "Alkali neutralises lactic acid so sour milk passes acidity checks — a food-safety and legal violation.",
      },
      {
        q: "Antibiotic residues in milk mainly harm…",
        options: [
          "Only taste",
          "Starter culture performance and consumer safety/compliance",
          "Fat recovery only",
          "Nothing",
        ],
        answer: 1,
        why: "Residues inhibit dahi/cheese starter cultures and breach residue limits; withdrawal periods must be observed.",
      },
      {
        q: "Best platform defence against adulteration is…",
        options: [
          "One test at month end",
          "Routine platform tests + confirmatory lab tests + records per supplier",
          "Only CLR",
          "Only smell",
        ],
        answer: 1,
        why: "Layered testing with supplier-wise records deters adulteration and makes trace-back possible.",
      },
    ],
    cards: [
      ["Urea", "Raises apparent nitrogen/protein — detected by DMAB/urease-based tests."],
      ["Neutraliser", "Soda/alkali masking acidity; detected by rosolic acid and related tests."],
      ["Detergent", "Synthetic milk indicator; methylene-blue/chloroform-type screening tests."],
      ["Preservative", "Formalin/H₂O₂ extend shelf life illegally; specific chemical tests apply."],
      ["Confirm first", "Screening positive → confirmatory test + sealed sample + record."],
    ],
  },
};

export function LearningCheck({ topic }: { topic: LearningTopic }) {
  const deck = DECKS[topic];
  const [mode, setMode] = useState<"quiz" | "cards">("quiz");
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const answered = Object.keys(picked).length;
  const score = deck.questions.reduce(
    (sum, q, i) => sum + (picked[i] === q.answer ? 1 : 0),
    0,
  );

  return (
    <section className="my-4 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-indigo-950">{deck.title}</h3>
        <div className="flex gap-2">
          <Button size="sm" variant={mode === "quiz" ? "default" : "outline"} onClick={() => setMode("quiz")}>
            5-Question Quiz
          </Button>
          <Button size="sm" variant={mode === "cards" ? "default" : "outline"} onClick={() => setMode("cards")}>
            Flashcards
          </Button>
        </div>
      </div>

      {mode === "quiz" ? (
        <div className="mt-3 space-y-4">
          {deck.questions.map((q, qi) => (
            <div key={qi} className="rounded-xl bg-white p-3 shadow-sm">
              <p className="text-sm font-semibold text-slate-800">
                {qi + 1}. {q.q}
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oi) => {
                  const isPicked = picked[qi] === oi;
                  const revealed = picked[qi] !== undefined;
                  return (
                    <button
                      key={oi}
                      type="button"
                      onClick={() => setPicked((p) => ({ ...p, [qi]: oi }))}
                      className={cn(
                        "rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                        revealed && oi === q.answer
                          ? "border-emerald-500 bg-emerald-50 font-semibold text-emerald-900"
                          : isPicked
                            ? "border-red-400 bg-red-50 text-red-900"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                      )}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {picked[qi] !== undefined && (
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{q.why}</p>
              )}
            </div>
          ))}
          <p className="text-sm font-bold text-indigo-950">
            Score: {score}/{deck.questions.length}
            {answered === deck.questions.length
              ? score === deck.questions.length
                ? " — Excellent, concept is clear."
                : " — review the explanations, then retry."
              : ` · ${answered}/${deck.questions.length} answered`}
          </p>
          {answered > 0 && (
            <Button size="sm" variant="outline" onClick={() => setPicked({})}>
              Retry Quiz
            </Button>
          )}
        </div>
      ) : (
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="flex min-h-[140px] w-full flex-col items-center justify-center rounded-xl bg-white p-5 text-center shadow-sm"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-500">
              Card {cardIndex + 1}/{deck.cards.length} · tap to flip
            </span>
            <span className="mt-2 text-base font-bold text-slate-800">
              {flipped ? deck.cards[cardIndex][1] : deck.cards[cardIndex][0]}
            </span>
          </button>
          <div className="mt-3 flex justify-between">
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setCardIndex((i) => (i - 1 + deck.cards.length) % deck.cards.length);
                setFlipped(false);
              }}
            >
              Previous
            </Button>
            <Button
              size="sm"
              onClick={() => {
                setCardIndex((i) => (i + 1) % deck.cards.length);
                setFlipped(false);
              }}
            >
              Next Card
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
