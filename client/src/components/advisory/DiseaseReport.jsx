import React from "react";
import { Bug, ShieldCheck, AlertTriangle, Sparkles, CheckCircle } from "lucide-react";

export function DiseaseReport({ payload }) {
  const isHealthy = payload.is_healthy;
  const severity = payload.severity || "none";

  const severityBadgeClass = {
    none: "bg-emerald-100 text-emerald-800 border-emerald-300",
    low: "bg-blue-100 text-blue-800 border-blue-300",
    moderate: "bg-amber-100 text-amber-800 border-amber-300",
    high: "bg-rose-100 text-rose-800 border-rose-300",
    severe: "bg-rose-900 text-white border-rose-950 animate-pulse"
  }[severity] || "bg-slate-100 text-slate-800 border-slate-300";

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Bug className="w-5 h-5 text-rose-600" />
            AI Pest & Disease Diagnostic Report
          </h3>
          <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${severityBadgeClass}`}>
            Severity: {severity}
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-1">{payload.notes}</p>
      </div>

      {/* Primary Diagnosis Box */}
      <div className={`p-5 rounded-2xl border ${isHealthy ? "bg-emerald-50 border-emerald-200" : "bg-rose-50 border-rose-200"}`}>
        <div className="flex items-start gap-3">
          {isHealthy ? (
            <CheckCircle className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
          )}
          <div>
            <h4 className="font-extrabold text-slate-900 text-base">{payload.diagnosis}</h4>
            <p className="text-xs text-slate-600 mt-1">
              Estimated Canopy/Foliage Affected Area: <strong className="text-slate-800">{payload.affected_area_estimate_pct}%</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Treatments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Organic Option */}
        <div className="bg-emerald-50/40 border border-emerald-200 rounded-2xl p-5">
          <h4 className="font-bold text-emerald-900 text-sm mb-2 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-600" /> Organic & Bio-Control Remedy
          </h4>
          <p className="text-xs text-emerald-950 leading-relaxed bg-white p-3 rounded-xl border border-emerald-100">
            {payload.organic_treatment}
          </p>
        </div>

        {/* Chemical Option */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
          <h4 className="font-bold text-slate-900 text-sm mb-2 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-slate-700" /> Targeted Chemical Treatment
          </h4>
          <p className="text-xs text-slate-800 leading-relaxed bg-white p-3 rounded-xl border border-slate-100">
            {payload.chemical_treatment}
          </p>
        </div>
      </div>

      {/* Prevention Tips */}
      {payload.prevention_tips && payload.prevention_tips.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <h4 className="font-bold text-slate-900 text-sm mb-3">Field Management & Prevention Best Practices</h4>
          <ul className="space-y-2 text-xs text-slate-600">
            {payload.prevention_tips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-slate-100 text-slate-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
