import React from "react";
import { ShieldCheck, ShieldAlert } from "lucide-react";

export function ConfidenceBadge({ score = 0.85 }) {
  const percentage = Math.round(score * 100);
  const isHigh = score >= 0.75;
  const isMedium = score >= 0.5 && score < 0.75;

  const colorClass = isHigh
    ? "bg-emerald-100 text-emerald-800 border-emerald-300"
    : isMedium
    ? "bg-amber-100 text-amber-800 border-amber-300"
    : "bg-rose-100 text-rose-800 border-rose-300";

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${colorClass}`}>
      {isHigh ? (
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
      ) : (
        <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
      )}
      <span>{percentage}% AI Confidence</span>
    </span>
  );
}
