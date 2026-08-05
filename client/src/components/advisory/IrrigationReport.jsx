import React from "react";
import { CloudSun, AlertCircle, Droplets, CheckCircle, Eye } from "lucide-react";

export function IrrigationReport({ payload }) {
  const schedule = payload.irrigation_schedule || [];
  const alerts = payload.weather_risk_alerts || [];

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <CloudSun className="w-5 h-5 text-blue-600" />
          7-Day Weather & Irrigation Advisory
        </h3>
        <p className="text-xs text-slate-500 mt-1">{payload.notes}</p>
      </div>

      {/* Weather Risk Warnings */}
      {alerts.length > 0 && (
        <div className="space-y-3">
          {alerts.map((alert, idx) => {
            const isCrit = alert.severity === "critical" || alert.severity === "warning";
            return (
              <div
                key={idx}
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  isCrit ? "bg-amber-50 border-amber-200 text-amber-900" : "bg-blue-50 border-blue-200 text-blue-900"
                }`}
              >
                <AlertCircle className={`w-5 h-5 shrink-0 mt-0.5 ${isCrit ? "text-amber-600" : "text-blue-600"}`} />
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wide">{alert.risk_type}</h4>
                  <p className="text-xs mt-0.5">{alert.recommendation}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 7-Day Action Schedule Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
          <h4 className="font-bold text-slate-900 text-sm">7-Day Field Irrigation Plan</h4>
        </div>
        <div className="divide-y divide-slate-100">
          {schedule.map((item, idx) => {
            const isIrrigate = item.action === "irrigate";
            const isSkip = item.action === "skip";

            return (
              <div key={idx} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/50 transition">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-slate-100 font-bold text-xs text-slate-700 flex items-center justify-center shrink-0">
                    Day {item.day_offset}
                  </span>
                  <div>
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full capitalize inline-flex items-center gap-1 ${
                      isIrrigate ? "bg-blue-100 text-blue-800" :
                      isSkip ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-700"
                    }`}>
                      {isIrrigate && <Droplets className="w-3 h-3 text-blue-600" />}
                      {isSkip && <CheckCircle className="w-3 h-3 text-amber-600" />}
                      {!isIrrigate && !isSkip && <Eye className="w-3 h-3 text-slate-500" />}
                      {item.action}
                    </span>
                    {item.amount_mm > 0 && (
                      <span className="text-xs font-semibold text-slate-600 ml-2">
                        ({item.amount_mm} mm)
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-xs text-slate-600 max-w-lg sm:text-right">
                  {item.reason}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
