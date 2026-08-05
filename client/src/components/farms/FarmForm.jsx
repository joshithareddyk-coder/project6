import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { farmSchema } from "../../../../shared/schemas/farm";

export function FarmForm({ initialData, onSubmit, loading, buttonLabel = "Save Farm Profile" }) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(farmSchema),
    defaultValues: initialData || {
      farm_name: "",
      state: "Telangana",
      district: "Karimnagar",
      village: "",
      land_size_acres: 5.0,
      soil_type: "Black",
      irrigation_type: "Borewell",
      current_season: "kharif",
      latitude: 18.4386,
      longitude: 79.1288
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Farm Name *</label>
        <input
          type="text"
          {...register("farm_name")}
          placeholder="e.g. Green Valley Farm"
          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agri-600"
        />
        {errors.farm_name && <p className="text-xs text-rose-600 mt-1">{errors.farm_name.message}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">State *</label>
          <input
            type="text"
            {...register("state")}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
          {errors.state && <p className="text-xs text-rose-600 mt-1">{errors.state.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">District *</label>
          <input
            type="text"
            {...register("district")}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
          {errors.district && <p className="text-xs text-rose-600 mt-1">{errors.district.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Village / Mandal</label>
          <input
            type="text"
            {...register("village")}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Land Size (Acres) *</label>
          <input
            type="number"
            step="0.1"
            {...register("land_size_acres", { valueAsNumber: true })}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
          {errors.land_size_acres && <p className="text-xs text-rose-600 mt-1">{errors.land_size_acres.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Soil Type *</label>
          <select
            {...register("soil_type")}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          >
            <option value="Alluvial">Alluvial</option>
            <option value="Black">Black (Regur)</option>
            <option value="Red">Red Soil</option>
            <option value="Laterite">Laterite</option>
            <option value="Arid">Arid / Sandy</option>
            <option value="Saline">Saline Soil</option>
            <option value="Peaty">Peaty / Marshy</option>
          </select>
          {errors.soil_type && <p className="text-xs text-rose-600 mt-1">{errors.soil_type.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Irrigation Source *</label>
          <select
            {...register("irrigation_type")}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          >
            <option value="Rainfed">Rainfed</option>
            <option value="Canal">Canal</option>
            <option value="Borewell">Borewell / Tube well</option>
            <option value="Drip">Drip Irrigation</option>
            <option value="Sprinkler">Sprinkler System</option>
            <option value="Tank">Tank / Pond</option>
          </select>
          {errors.irrigation_type && <p className="text-xs text-rose-600 mt-1">{errors.irrigation_type.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Current Season *</label>
          <select
            {...register("current_season")}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          >
            <option value="kharif">Kharif (Monsoon / Rain)</option>
            <option value="rabi">Rabi (Winter)</option>
            <option value="zaid">Zaid (Summer)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Latitude (Optional)</label>
          <input
            type="number"
            step="any"
            {...register("latitude", { valueAsNumber: true })}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Longitude (Optional)</label>
          <input
            type="number"
            step="any"
            {...register("longitude", { valueAsNumber: true })}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </div>
      </div>

      <div className="pt-4 flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="bg-agri-600 hover:bg-agri-700 text-white font-semibold text-xs px-6 py-2.5 rounded-xl transition shadow-md disabled:opacity-50"
        >
          {loading ? "Saving..." : buttonLabel}
        </button>
      </div>
    </form>
  );
}
