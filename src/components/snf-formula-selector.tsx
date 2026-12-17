"use client";

import React, { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/**
 * Two SNF-from-CLR formulas offered across DairyHub calculators.
 * Saurabh's decision (17 Dec 2026): give both as an option everywhere
 * SNF is calculated from CLR + Fat, instead of forcing one factor.
 */
export type SnfFormulaKey = "richmond" | "modified_pricing";

export const SNF_FORMULA_OPTIONS: Record<
  SnfFormulaKey,
  { label: string; formulaText: string; calc: (clr: number, fat: number) => number }
> = {
  richmond: {
    label: "Richmond (0.21F + 0.36)",
    formulaText: "SNF % = (CLR / 4) + (0.21 × Fat %) + 0.36",
    calc: (clr, fat) => clr / 4 + 0.21 * fat + 0.36,
  },
  modified_pricing: {
    label: "Modified / Pricing (0.25F + 0.72)",
    formulaText: "SNF % = (CLR / 4) + (0.25 × Fat %) + 0.72",
    calc: (clr, fat) => clr / 4 + 0.25 * fat + 0.72,
  },
};

/** Round half-up to 2 decimals for display (8.305 -> "8.31", unlike float toFixed). */
export function formatSnfPercent(value: number): string {
  return (Math.round((value + 1e-9) * 100) / 100).toFixed(2);
}

export function otherSnfFormula(key: SnfFormulaKey): SnfFormulaKey {
  return key === "richmond" ? "modified_pricing" : "richmond";
}

/**
 * Formula choice state, persisted per calculator in localStorage
 * (same pattern the mass-balance calculator already uses for its
 * formula choice). The default preserves each calculator's previous
 * behaviour so existing users' numbers do not silently change.
 */
export function useSnfFormula(defaultKey: SnfFormulaKey, storageKey: string) {
  const [formula, setFormula] = useState<SnfFormulaKey>(defaultKey);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`dairyhub_snf_formula_${storageKey}`);
      if (saved === "richmond" || saved === "modified_pricing") {
        setFormula(saved);
      }
    } catch {
      // localStorage unavailable — keep the default.
    }
  }, [storageKey]);

  const selectFormula = (key: SnfFormulaKey) => {
    setFormula(key);
    try {
      localStorage.setItem(`dairyhub_snf_formula_${storageKey}`, key);
    } catch {
      // Non-fatal: choice still applies for this session.
    }
  };

  return [formula, selectFormula] as const;
}

export function SnfFormulaSelector({
  value,
  onChange,
  className,
}: {
  value: SnfFormulaKey;
  onChange: (key: SnfFormulaKey) => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label className="text-sm font-semibold mb-2 block">SNF Formula</Label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" role="radiogroup" aria-label="SNF formula">
        {(Object.keys(SNF_FORMULA_OPTIONS) as SnfFormulaKey[]).map((key) => {
          const option = SNF_FORMULA_OPTIONS[key];
          const selected = value === key;
          return (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(key)}
              className={cn(
                "text-left rounded-lg border-2 px-3 py-2 transition-all",
                selected
                  ? "border-indigo-600 bg-indigo-50 shadow-sm"
                  : "border-gray-200 bg-white hover:border-indigo-300"
              )}
            >
              <span className={cn("block text-sm font-bold", selected ? "text-indigo-800" : "text-gray-700")}>
                {option.label}
              </span>
              <span className="block text-xs text-gray-500 font-mono mt-0.5">{option.formulaText}</span>
            </button>
          );
        })}
      </div>
      <p className="text-xs text-gray-500 mt-1.5">
        Select the formula your plant/union applies. The result below also shows the other
        formula&apos;s value for comparison.
      </p>
    </div>
  );
}

/** Small side-by-side comparison line: selected value is primary. */
export function SnfFormulaComparison({
  clr,
  fat,
  selected,
  className,
}: {
  clr: number;
  fat: number;
  selected: SnfFormulaKey;
  className?: string;
}) {
  if (!(clr > 0) || !(fat > 0)) return null;
  const other = otherSnfFormula(selected);
  const selectedValue = SNF_FORMULA_OPTIONS[selected].calc(clr, fat);
  const otherValue = SNF_FORMULA_OPTIONS[other].calc(clr, fat);
  return (
    <div className={cn("text-xs text-gray-600", className)}>
      <span className="font-semibold text-gray-800">
        {SNF_FORMULA_OPTIONS[selected].label}: {formatSnfPercent(selectedValue)}% SNF
      </span>
      <span className="mx-1.5 text-gray-400">|</span>
      <span>
        {SNF_FORMULA_OPTIONS[other].label}: {formatSnfPercent(otherValue)}% SNF
      </span>
      <span className="mx-1.5 text-gray-400">|</span>
      <span>Difference: {formatSnfPercent(Math.abs(selectedValue - otherValue))}%</span>
    </div>
  );
}
