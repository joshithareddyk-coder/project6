import React from "react";
import { TrendingUp, TrendingDown, Minus, Store, ArrowUpRight } from "lucide-react";

export function MarketPriceReport({ payload }) {
  const range = payload.estimated_price_range_per_quintal || { min: 0, max: 0 };
  const trend = payload.trend_direction || "stable";
  const rec = payload.recommendation || "hold";

  const recBadge = {
    sell_now: "bg-emerald-600 text-white",
    hold: "bg-amber-600 text-white",
    sell_partial: "bg-purple-600 text-white"
  }[rec] || "bg-slate-700 text-white";

  const recLabel = {
    sell_now: "SELL NOW (Peak Mandi Rates)",
    hold: "HOLD STOCK (Price Spike Expected)",
    sell_partial: "PARTIAL SELL (50% Liquidate)"
  }[rec] || rec.toUpperCase();

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-purple-600" />
          Market Price & Sell Timing Advisory: {payload.crop_name}
        </h3>
        <p className="text-xs text-slate-500 mt-1">{payload.notes}</p>
      </div>

      {/* Hero Recommendation Banner */}
      <div className="bg-purple-900 text-white rounded-2xl p-6 shadow-md relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-purple-300 uppercase block mb-1">
              Strategic AI Sell Guidance
            </span>
            <span className={`text-xs font-extrabold px-3 py-1 rounded-lg uppercase tracking-wider inline-block ${recBadge}`}>
              {recLabel}
            </span>
          </div>
          <div className="bg-purple-800/80 border border-purple-700/60 rounded-xl p-3 text-right shrink-0">
            <span className="text-[11px] text-purple-300 block">Est. Mandi Price / Quintal</span>
            <span className="text-2xl font-extrabold text-white">₹{range.min} - ₹{range.max}</span>
          </div>
        </div>
      </div>

      {/* Rationale & Mandis */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div>
          <h4 className="font-bold text-slate-900 text-sm mb-1">Market Trend Rationale</h4>
          <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
            {payload.rationale}
          </p>
        </div>

        {payload.nearest_markets && payload.nearest_markets.length > 0 && (
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1">
              <Store className="w-3.5 h-3.5 text-purple-600" /> Nearby Regional Mandis
            </h4>
            <div className="flex flex-wrap gap-2">
              {payload.nearest_markets.map((mkt, idx) => (
                <span key={idx} className="bg-slate-100 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 flex items-center gap-1">
                  <span>{mkt}</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
