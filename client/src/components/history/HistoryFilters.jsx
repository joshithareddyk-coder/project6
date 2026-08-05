import React from "react";
import { Filter } from "lucide-react";

export function HistoryFilters({ farms = [], selectedFarm, selectedType, onFarmChange, onTypeChange }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center gap-4 text-xs shadow-xs mb-6">
      <div className="flex items-center gap-2 text-slate-500 font-semibold">
        <Filter className="w-4 h-4 text-agri-600" />
        <span>Filter Records:</span>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-slate-600 font-medium">Farm:</label>
        <select
          value={selectedFarm}
          onChange={(e) => onFarmChange(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-medium"
        >
          <option value="">All Farms</option>
          {farms.map((f) => (
            <option key={f.id} value={f.id}>{f.farm_name}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-slate-600 font-medium">Advisory Type:</label>
        <select
          value={selectedType}
          onChange={(e) => onTypeChange(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-medium"
        >
          <option value="">All Advisory Types</option>
          <option value="crop_selection">Crop Selection</option>
          <option value="soil_fertilizer">Soil & Fertilizer</option>
          <option value="pest_disease">Pest & Disease</option>
          <option value="irrigation_weather">Irrigation & Weather</option>
          <option value="market_price">Market Price</option>
        </select>
      </div>
    </div>
  );
}
