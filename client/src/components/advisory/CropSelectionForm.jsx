import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cropSelectionRequestSchema } from "../../../../shared/schemas/advisory";
import { Sparkles } from "lucide-react";

export function CropSelectionForm({ farm, onSubmit, loading }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(cropSelectionRequestSchema),
    defaultValues: {
      farm_id: farm.id,
      season: farm.current_season || "kharif",
      budget_per_acre: 15000,
      previous_crop: "Paddy (Rice)",
      farming_goal: "max_profit",
      language: "en"
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
      <div className="bg-agri-50 border border-agri-200 rounded-xl p-3 text-xs text-agri-900">
        <p className="font-semibold">Farm Profile Context:</p>
        <p className="mt-0.5">{farm.farm_name} • {farm.land_size_acres} Acres • {farm.soil_type} Soil • {farm.irrigation_type} Irrigation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Target Season *</label>
          <select {...register("season")} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
            <option value="kharif">Kharif (Monsoon)</option>
            <option value="rabi">Rabi (Winter)</option>
            <option value="zaid">Zaid (Summer)</option>
          </select>
          {errors.season && <p className="text-xs text-rose-600 mt-1">{errors.season.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Farming Goal *</label>
          <select {...register("farming_goal")} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
            <option value="max_profit">Maximum Profitability</option>
            <option value="max_yield">Maximum Crop Yield</option>
            <option value="low_risk">Low Risk / Climate Resilient</option>
            <option value="sustainable">Sustainable / Organic Farming</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Budget Per Acre (₹)</label>
          <input
            type="number"
            {...register("budget_per_acre", { valueAsNumber: true })}
            placeholder="15000"
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Previous Crop Grown</label>
          <input
            type="text"
            {...register("previous_crop")}
            placeholder="e.g. Rice / Wheat"
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </div>
      </div>

      <div className="pt-2 flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="bg-agri-600 hover:bg-agri-700 disabled:opacity-50 text-white font-semibold text-xs px-6 py-2.5 rounded-xl transition shadow-md flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>{loading ? "Generating AI Advisory..." : "Generate Crop Selection Report"}</span>
        </button>
      </div>
    </form>
  );
}
