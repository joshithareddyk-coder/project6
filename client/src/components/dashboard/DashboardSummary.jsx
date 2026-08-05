import React from "react";
import { Tractor, Sparkles, AlertTriangle, CloudSun } from "lucide-react";

export function DashboardSummary({ farmCount = 0, advisoryCount = 0, alertCount = 0 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-agri-100 text-agri-700 flex items-center justify-center shrink-0">
          <Tractor className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs text-slate-500 font-medium block">Active Farms</span>
          <span className="text-2xl font-extrabold text-slate-900">{farmCount}</span>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs text-slate-500 font-medium block">AI Advisories Generated</span>
          <span className="text-2xl font-extrabold text-slate-900">{advisoryCount}</span>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs text-slate-500 font-medium block">Active Weather/Disease Alerts</span>
          <span className="text-2xl font-extrabold text-slate-900">{alertCount}</span>
        </div>
      </div>
    </div>
  );
}
