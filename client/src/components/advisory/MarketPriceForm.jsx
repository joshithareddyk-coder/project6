import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { marketPriceRequestSchema } from "../../../../shared/schemas/advisory";
import { TrendingUp } from "lucide-react";

export function MarketPriceForm({ farm, onSubmit, loading }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(marketPriceRequestSchema),
    defaultValues: {
      farm_id: farm.id,
      crop_name: "Paddy (Rice)",
      quantity_available_quintals: 50,
      nearest_market_override: `${farm.district} APMC Mandi`,
      language: "en"
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
      <div className="bg-purple-50 border border-purple-200 rounded-xl p-3 text-xs text-purple-900">
        <p className="font-semibold">Mandi & Market Context:</p>
        <p className="mt-0.5">{farm.farm_name} • Region: {farm.district}, {farm.state}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Crop Name *</label>
          <input
            type="text"
            {...register("crop_name")}
            placeholder="e.g. Paddy, Wheat, Cotton, Tomato"
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          {errors.crop_name && <p className="text-xs text-rose-600 mt-1">{errors.crop_name.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Available Quantity (Quintals)</label>
          <input
            type="number"
            {...register("quantity_available_quintals", { valueAsNumber: true })}
            placeholder="50"
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Nearest Mandi / Market Name</label>
        <input
          type="text"
          {...register("nearest_market_override")}
          placeholder="e.g. Karimnagar APMC Main Mandi"
          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
        />
      </div>

      <div className="pt-2 flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-semibold text-xs px-6 py-2.5 rounded-xl transition shadow-md flex items-center gap-2"
        >
          <TrendingUp className="w-4 h-4" />
          <span>{loading ? "Analyzing Mandi Trends..." : "Generate Market Price Advisory"}</span>
        </button>
      </div>
    </form>
  );
}
