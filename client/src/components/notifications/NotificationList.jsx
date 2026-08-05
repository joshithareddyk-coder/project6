import React from "react";
import { AlertTriangle, Info, Bell, CheckCircle } from "lucide-react";

export function NotificationList({ notifications = [], onMarkRead }) {
  if (notifications.length === 0) {
    return (
      <div className="p-8 text-center bg-white border border-slate-200 rounded-2xl text-slate-500 text-xs">
        No active notifications or weather alerts.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {notifications.map((item) => {
        const isWarning = item.severity === "warning" || item.severity === "critical";
        return (
          <div
            key={item.id}
            className={`p-4 rounded-2xl border transition flex items-start justify-between gap-3 ${
              item.is_read ? "bg-white border-slate-200 opacity-75" : isWarning ? "bg-amber-50/60 border-amber-200" : "bg-blue-50/60 border-blue-200"
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-xl shrink-0 mt-0.5 ${isWarning ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"}`}>
                {isWarning ? <AlertTriangle className="w-5 h-5" /> : <Info className="w-5 h-5" />}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <span>{item.title}</span>
                  {!item.is_read && (
                    <span className="w-2 h-2 rounded-full bg-rose-500 inline-block"></span>
                  )}
                </h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.message}</p>
                <span className="text-[10px] text-slate-400 block mt-2">
                  {new Date(item.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                </span>
              </div>
            </div>

            {!item.is_read && onMarkRead && (
              <button
                onClick={() => onMarkRead(item.id)}
                className="text-xs text-slate-500 hover:text-agri-700 font-semibold px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition shrink-0"
              >
                Mark Read
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
