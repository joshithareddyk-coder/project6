import React from "react";
import { TestTube, Calendar, ShieldCheck, Leaf } from "lucide-react";

export function FertilizerReport({ payload }) {
  const npk = payload.npk_recommendation_kg_per_acre || { nitrogen: 0, phosphorus: 0, potassium: 0 };
  const products = payload.fertilizer_products || [];
  const amendments = payload.soil_amendments || [];

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <TestTube className="w-5 h-5 text-amber-600" />
          Nutrient & Fertilizer Plan for {payload.target_crop}
        </h3>
        <p className="text-xs text-slate-500 mt-1">{payload.notes}</p>
      </div>

      {/* NPK Breakdown */}
      <div className="bg-amber-50/50 border border-amber-200 rounded-2xl p-5">
        <h4 className="font-semibold text-amber-900 text-sm mb-3">Recommended N-P-K Dosage (kg / Acre)</h4>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-white p-3 rounded-xl border border-amber-100 shadow-2xs">
            <span className="text-xs text-slate-400 font-bold block">NITROGEN (N)</span>
            <span className="text-2xl font-extrabold text-amber-700">{npk.nitrogen}</span>
            <span className="text-[10px] text-slate-500 block">kg / acre</span>
          </div>
          <div className="bg-white p-3 rounded-xl border border-amber-100 shadow-2xs">
            <span className="text-xs text-slate-400 font-bold block">PHOSPHORUS (P)</span>
            <span className="text-2xl font-extrabold text-amber-700">{npk.phosphorus}</span>
            <span className="text-[10px] text-slate-500 block">kg / acre</span>
          </div>
          <div className="bg-white p-3 rounded-xl border border-amber-100 shadow-2xs">
            <span className="text-xs text-slate-400 font-bold block">POTASSIUM (K)</span>
            <span className="text-2xl font-extrabold text-amber-700">{npk.potassium}</span>
            <span className="text-[10px] text-slate-500 block">kg / acre</span>
          </div>
        </div>
      </div>

      {/* Fertilizer Compound Schedule */}
      <div>
        <h4 className="font-bold text-slate-900 text-sm mb-3 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-amber-600" />
          Fertilizer Application Schedule by Stage
        </h4>
        <div className="space-y-3">
          {products.map((prod, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-2xs">
              <div>
                <h5 className="font-bold text-slate-800 text-sm">{prod.product_name}</h5>
                <p className="text-xs text-slate-500 mt-0.5">Stage: <span className="font-medium text-slate-700">{prod.application_stage}</span></p>
              </div>
              <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1.5 rounded-lg shrink-0 self-start md:self-center">
                Dosage: {prod.quantity_per_acre}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Soil Amendments */}
      {amendments.length > 0 && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <h4 className="font-semibold text-slate-800 text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Leaf className="w-3.5 h-3.5 text-emerald-600" /> Recommended Soil Amendments
          </h4>
          <ul className="list-disc list-inside text-xs text-slate-600 space-y-1">
            {amendments.map((am, aIdx) => (
              <li key={aIdx}>{am}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
