import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { soilFertilizerRequestSchema } from "../../../../shared/schemas/advisory";
import { TestTube } from "lucide-react";

export function SoilFertilizerForm({ farm, onSubmit, loading }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(soilFertilizerRequestSchema),
    defaultValues: {
      farm_id: farm.id,
      target_crop: "Paddy (Rice)",
      soil_ph: 6.8,
      known_n_kg_ha: 140,
      known_p_kg_ha: 22,
      known_k_kg_ha: 180,
      organic_matter_pct: 0.65,
      language: "en"
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900">
        <p className="font-semibold">Soil Profile Context:</p>
        <p className="mt-0.5">{farm.farm_name} • {farm.soil_type} Soil • {farm.land_size_acres} Acres</p>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Target Crop *</label>
        <input
          type="text"
          {...register("target_crop")}
          placeholder="e.g. Paddy (Rice), Wheat, Cotton, Maize"
          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        {errors.target_crop && <p className="text-xs text-rose-600 mt-1">{errors.target_crop.message}</p>}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Soil pH (3-10)</label>
          <input
            type="number"
            step="0.1"
            {...register("soil_ph", { valueAsNumber: true })}
            placeholder="6.5"
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Nitrogen N (kg/ha)</label>
          <input
            type="number"
            {...register("known_n_kg_ha", { valueAsNumber: true })}
            placeholder="140"
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Phosphorus P (kg/ha)</label>
          <input
            type="number"
            {...register("known_p_kg_ha", { valueAsNumber: true })}
            placeholder="25"
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Potassium K (kg/ha)</label>
          <input
            type="number"
            {...register("known_k_kg_ha", { valueAsNumber: true })}
            placeholder="180"
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </div>
      </div>

      <div className="pt-2 flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white font-semibold text-xs px-6 py-2.5 rounded-xl transition shadow-md flex items-center gap-2"
        >
          <TestTube className="w-4 h-4" />
          <span>{loading ? "Calculating Nutrient Plan..." : "Generate Fertilizer Plan"}</span>
        </button>
      </div>
    </form>
  );
}
