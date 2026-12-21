"use client";
import { useEffect, useState } from "react";
// Production Calculations accuracy guide — English + Hinglish, same numbers.
export function ProductionUpgradeVisuals() {
  const [lang, setLang] = useState("en");
  useEffect(() => {
    const read = () => setLang(localStorage.getItem("dairy-hub-language") || "en");
    read(); const i = setInterval(read, 800); return () => clearInterval(i);
  }, []);
  const hi = lang === "hi";
  const t = (en: string, hing: string) => (hi ? hing : en);
  const rows: [string, string, string][] = [
    [t("Paneer casein", "Paneer casein"), "1000 L, Fat 4.5%, SNF 8.5%", t("Casein = SNF x 30% = 26.3 kg; paneer ~147 kg (14.3%)", "Casein = SNF x 30% = 26.3 kg; paneer ~147 kg (14.3%)")],
    [t("CIP caustic", "CIP caustic"), "500 L, 1.5% NaOH, 50% stock", t("Stock ~10.0 L (density-corrected), not 15 L", "Stock ~10.0 L (density-corrected), 15 L nahi")],
    [t("Chilling + PHE", "Chilling + PHE"), "5000 L, 35 to 4 C, PHE to 12 C", t("Compressor sizes only on 12 to 4 C stage", "Compressor sirf 12 to 4 C stage par size hoga")],
    [t("Margin", "Margin"), t("Profit / Revenue", "Profit / Revenue"), t("Margin % = profit / revenue x 100 (not markup on cost)", "Margin % = profit / revenue x 100 (cost par markup nahi)")],
  ];
  return (
    <div className="w-full min-w-0 space-y-3 mb-4">
      <div className="rounded-2xl border bg-white p-3 sm:p-4 overflow-hidden">
        <div className="font-bold text-sm sm:text-base">{t("Mass Balance — every tool follows this", "Mass Balance — har tool yahi follow karta hai")}</div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] sm:text-xs font-semibold">
          <div className="rounded-xl bg-blue-50 border border-blue-200 p-2 break-words">INPUT<br />Fat + SNF + Water</div>
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-2 break-words">PROCESS<br />Recovery / Loss</div>
          <div className="rounded-xl bg-green-50 border border-green-200 p-2 break-words">OUTPUT<br />Product + Whey/Loss</div>
        </div>
        <p className="mt-2 text-xs text-slate-600 break-words">{t("Input solids = product solids + loss solids. If a result breaks this, check inputs before using it for payment or production.", "Input solids = product solids + loss solids. Result isse tode to payment/production se pehle inputs check karo.")}</p>
      </div>
      <div className="rounded-2xl border bg-white p-3 sm:p-4 overflow-hidden">
        <div className="font-bold text-sm sm:text-base">{t("Accuracy checks (worked examples)", "Accuracy checks (worked examples)")}</div>
        <div className="mt-2 overflow-x-auto"><table className="w-full text-xs min-w-[520px]">
          <thead><tr className="text-left text-slate-500"><th className="py-1 pr-2">Tool</th><th className="py-1 pr-2">Input</th><th className="py-1">{t("Correct result", "Sahi result")}</th></tr></thead>
          <tbody>{rows.map(r => <tr key={r[0]} className="border-t"><td className="py-1.5 pr-2 font-semibold">{r[0]}</td><td className="py-1.5 pr-2">{r[1]}</td><td className="py-1.5">{r[2]}</td></tr>)}</tbody>
        </table></div>
        <p className="mt-2 text-xs text-slate-600 break-words">{t("Change any input and calculate again — old results must not be read with new inputs. Percentages must stay within 0-100 and fat + SNF + moisture must not exceed 100%.", "Input badlo to dobara calculate karo — purana result naye input ke saath mat padho. Percentage 0-100 ke andar, fat + SNF + moisture 100% se zyada nahi.")}</p>
      </div>
    </div>
  );
}
