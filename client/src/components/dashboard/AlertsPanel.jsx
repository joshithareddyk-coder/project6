import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Info, Bell, ArrowRight } from "lucide-react";

export function AlertsPanel({ notifications = [] }) {
  const unread = notifications.filter(n => !n.is_read);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
          <Bell className="w-5 h-5 text-amber-600" />
          Active Weather & Field Alerts
        </h3>
        <Link to="/notifications" className="text-xs font-semibold text-agri-600 hover:text-agri-700 flex items-center gap-1">
          <span>Manage Alerts</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {unread.length === 0 ? (
        <p className="text-xs text-slate-500 py-4 text-center">No unread alerts for your farms.</p>
      ) : (
        <div className="space-y-3">
          {unread.slice(0, 3).map((item) => {
            const isWarn = item.severity === "warning" || item.severity === "critical";
            return (
              <div
                key={item.id}
                className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 ${
                  isWarn ? "bg-amber-50 border-amber-200 text-amber-900" : "bg-blue-50 border-blue-200 text-blue-900"
                }`}
              >
                {isWarn ? <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" /> : <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />}
                <div>
                  <h4 className="font-bold">{item.title}</h4>
                  <p className="mt-0.5 text-[11px] leading-tight text-slate-700">{item.message}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
