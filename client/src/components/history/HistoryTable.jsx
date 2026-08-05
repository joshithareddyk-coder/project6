import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar } from "lucide-react";
import { ConfidenceBadge } from "../common/ConfidenceBadge";

export function HistoryTable({ items = [] }) {
  if (items.length === 0) {
    return (
      <div className="p-8 text-center bg-white border border-slate-200 rounded-2xl text-slate-500 text-xs">
        No advisory records match the selected filters.
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
              <th className="p-4">Date</th>
              <th className="p-4">Advisory Type</th>
              <th className="p-4">Farm</th>
              <th className="p-4">AI Confidence</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/60 transition">
                <td className="p-4 font-medium text-slate-800 whitespace-nowrap">
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {new Date(item.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </div>
                </td>
                <td className="p-4 font-bold text-slate-900 capitalize">
                  {item.advisory_type.replace("_", " ")}
                </td>
                <td className="p-4 text-slate-600">
                  {item.farm_name || "Farm"}
                </td>
                <td className="p-4">
                  <ConfidenceBadge score={item.confidence_score} />
                </td>
                <td className="p-4 text-right">
                  <Link
                    to={`/advisory/${item.id}`}
                    className="inline-flex items-center gap-1 font-semibold text-agri-600 hover:text-agri-700 bg-agri-50 px-3 py-1.5 rounded-lg transition"
                  >
                    <span>View Report</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
