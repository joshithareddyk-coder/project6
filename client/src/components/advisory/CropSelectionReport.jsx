import React from "react";
import { Sprout, CheckCircle2, AlertTriangle, Coins, Droplets } from "lucide-react";

export function CropSelectionReport({ payload }) {
  const recommendations = payload.recommendations || [];

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Sprout className="w-5 h-5 text-emerald-600" />
          Recommended Crops for Your Farm
        </h3>
        <p className="text-xs text-slate-500 mt-1">{payload.notes}</p>
      </div>

      <div className="space-y-4">
        {recommendations.map((rec, idx) => (
          <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 hover:border-agri-300 transition">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-agri-600 text-white text-xs font-bold flex items-center justify-center">
                  #{rec.suitability_rank}
                </span>
                <h4 className="font-bold text-slate-900 text-base">{rec.crop_name}</h4>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="font-semibold text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-lg">
                  🌾 Yield: {rec.expected_yield_range}
                </span>
                <span className={`font-semibold px-2.5 py-1 rounded-lg capitalize ${
                  rec.water_requirement === "high" ? "bg-blue-100 text-blue-800" :
                  rec.water_requirement === "medium" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                }`}>
                  <Droplets className="w-3 h-3 inline mr-1" />
                  {rec.water_requirement} Water
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-100 mb-3">
              <strong className="text-slate-800">Agronomic Rationale:</strong> {rec.rationale}
            </p>

            {rec.input_cost_estimate_per_acre && (
              <p className="text-xs text-slate-600 mb-2 flex items-center gap-1 font-medium">
                <Coins className="w-3.5 h-3.5 text-amber-600" />
                Est. Input Cost: <span className="font-semibold text-slate-800">{rec.input_cost_estimate_per_acre} / Acre</span>
              </p>
            )}

            {rec.key_risks && rec.key_risks.length > 0 && (
              <div className="mt-3">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                  Key Risk Factors to Monitor:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {rec.key_risks.map((risk, rIdx) => (
                    <span key={rIdx} className="text-xs bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-1 rounded-lg flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3 text-rose-500" />
                      {risk}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
