"use client";

// Small flow visuals for the FSSAI upgrade topics. Text comes from the
// caller so English and Hinglish stay in step.

export function LicenceTierFlow({ labels }: { labels: string[] }) {
  return (
    <div className="my-3 flex flex-col gap-2 sm:flex-row sm:items-stretch">
      {labels.map((label, i) => (
        <div key={i} className="flex flex-1 items-center gap-2">
          <div
            className={`flex-1 rounded-xl border px-3 py-2 text-center text-[11px] font-bold leading-snug sm:text-xs ${
              i === 0
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : i === 1
                  ? "border-amber-200 bg-amber-50 text-amber-800"
                  : "border-red-200 bg-red-50 text-red-800"
            }`}
          >
            {label}
          </div>
          {i < labels.length - 1 && (
            <span className="hidden shrink-0 text-slate-400 sm:block">→</span>
          )}
        </div>
      ))}
    </div>
  );
}

export function SamplingFlow({ labels }: { labels: string[] }) {
  return (
    <div className="my-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
      {labels.map((label, i) => (
        <div
          key={i}
          className="rounded-xl border border-indigo-100 bg-indigo-50 px-2 py-2 text-center"
        >
          <div className="mx-auto mb-1 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white">
            {i + 1}
          </div>
          <p className="text-[11px] font-semibold leading-snug text-indigo-900 sm:text-xs">
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}
