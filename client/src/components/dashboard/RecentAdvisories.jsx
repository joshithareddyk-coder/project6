import React from "react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import { ConfidenceBadge } from "../common/ConfidenceBadge";

export function RecentAdvisories({ advisories = [] }) {
  if (advisories.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center text-xs text-slate-500">
        No recent AI advisories generated yet. Create your first report!
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
      <div className="p-5 border-b border-slate-100 flex items-center justify-between">
        <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-agri-600" />
          Recent AI Advisory Reports
        </h3>
        <Link to="/history" className="text-xs font-semibold text-agri-600 hover:text-agri-700 flex items-center gap-1">
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="divide-y divide-slate-100">
        {advisories.slice(0, 4).map((item) => (
          <div key={item.id} className="p-4 flex items-center justify-between gap-4 hover:bg-slate-50/60 transition">
            <div>
              <h4 className="font-bold text-slate-900 text-sm capitalize">
                {item.advisory_type.replace("_", " ")} Guidance
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                {new Date(item.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} • {item.farm_name || "Farm"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <ConfidenceBadge score={item.confidence_score} />
              <Link
                to={`/advisory/${item.id}`}
                className="text-xs font-semibold text-agri-600 hover:text-agri-700 bg-agri-50 px-3 py-1.5 rounded-lg transition"
              >
                Open
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
