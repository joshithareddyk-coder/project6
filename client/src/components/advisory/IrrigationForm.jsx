import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { irrigationRequestSchema } from "../../../../shared/schemas/advisory";
import { CloudSun } from "lucide-react";

export function IrrigationForm({ farm, onSubmit, loading }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(irrigationRequestSchema),
    defaultValues: {
      farm_id: farm.id,
      crop_name: "Paddy (Rice)",
      crop_stage: "vegetative",
      language: "en"
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-900">
        <p className="font-semibold">Weather & Irrigation Context:</p>
        <p className="mt-0.5">{farm.farm_name} • {farm.district}, {farm.state} • System: {farm.irrigation_type}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Crop Name *</label>
          <input
            type="text"
            {...register("crop_name")}
            placeholder="e.g. Paddy, Wheat, Maize"
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.crop_name && <p className="text-xs text-rose-600 mt-1">{errors.crop_name.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Crop Growth Stage *</label>
          <select {...register("crop_stage")} className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs">
            <option value="sowing">Sowing / Germination Stage</option>
            <option value="vegetative">Vegetative Growth Stage</option>
            <option value="flowering">Flowering / Grain Formation</option>
            <option value="maturity">Maturity / Pre-Harvest Stage</option>
          </select>
          {errors.crop_stage && <p className="text-xs text-rose-600 mt-1">{errors.crop_stage.message}</p>}
        </div>
      </div>

      <div className="pt-2 flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold text-xs px-6 py-2.5 rounded-xl transition shadow-md flex items-center gap-2"
        >
          <CloudSun className="w-4 h-4" />
          <span>{loading ? "Fetching Forecast & Schedule..." : "Generate 7-Day Irrigation Schedule"}</span>
        </button>
      </div>
    </form>
  );
}
