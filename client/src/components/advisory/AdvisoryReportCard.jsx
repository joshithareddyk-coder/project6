import React from "react";
import { ConfidenceBadge } from "../common/ConfidenceBadge";
import { CropSelectionReport } from "./CropSelectionReport";
import { FertilizerReport } from "./FertilizerReport";
import { DiseaseReport } from "./DiseaseReport";
import { IrrigationReport } from "./IrrigationReport";
import { MarketPriceReport } from "./MarketPriceReport";
import { Printer, Calendar } from "lucide-react";

export function AdvisoryReportCard({ advisory }) {
  if (!advisory) return null;

  const { advisory_type, response_payload, confidence_score, created_at } = advisory;

  const renderReportBody = () => {
    switch (advisory_type) {
      case "crop_selection":
        return <CropSelectionReport payload={response_payload} />;
      case "soil_fertilizer":
        return <FertilizerReport payload={response_payload} />;
      case "pest_disease":
        return <DiseaseReport payload={response_payload} />;
      case "irrigation_weather":
        return <IrrigationReport payload={response_payload} />;
      case "market_price":
        return <MarketPriceReport payload={response_payload} />;
      default:
        return <pre className="text-xs">{JSON.stringify(response_payload, null, 2)}</pre>;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
      {/* Header bar */}
      <div className="bg-slate-900 text-white p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-agri-400 uppercase">
            Official Agronomy Advisory Report
          </span>
          <h2 className="text-xl font-extrabold text-white tracking-tight capitalize mt-0.5">
            {advisory_type.replace("_", " ")} Guidance
          </h2>
          <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>Generated on {new Date(created_at || Date.now()).toLocaleDateString("en-IN", { dateStyle: "medium" })}</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ConfidenceBadge score={confidence_score || 0.85} />
          <button
            onClick={handlePrint}
            title="Print Report"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Report Body */}
      <div className="p-6 md:p-8">
        {renderReportBody()}
      </div>
    </div>
  );
}
