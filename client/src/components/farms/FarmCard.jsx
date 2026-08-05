import React from "react";
import { Link } from "react-router-dom";
import { Tractor, MapPin, Droplets, Mountain, ArrowRight } from "lucide-react";

export function FarmCard({ farm }) {
  return (
    <div className="bg-white border border-slate-200 hover:border-agri-400 rounded-2xl p-5 shadow-xs hover:shadow-md transition group flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-agri-100 text-agri-700 flex items-center justify-center shrink-0">
              <Tractor className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base group-hover:text-agri-700 transition">
                {farm.farm_name}
              </h3>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                <span>{farm.village ? `${farm.village}, ` : ""}{farm.district}, {farm.state}</span>
              </p>
            </div>
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full">
            {farm.current_season}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-4 pt-3 border-t border-slate-100 text-xs">
          <div className="bg-slate-50 rounded-lg p-2">
            <span className="text-[10px] text-slate-400 block font-medium">Land Size</span>
            <span className="font-semibold text-slate-800">{farm.land_size_acres} Acres</span>
          </div>
          <div className="bg-slate-50 rounded-lg p-2">
            <span className="text-[10px] text-slate-400 block font-medium flex items-center gap-0.5">
              <Mountain className="w-2.5 h-2.5" /> Soil
            </span>
            <span className="font-semibold text-slate-800">{farm.soil_type}</span>
          </div>
          <div className="bg-slate-50 rounded-lg p-2">
            <span className="text-[10px] text-slate-400 block font-medium flex items-center gap-0.5">
              <Droplets className="w-2.5 h-2.5" /> Water
            </span>
            <span className="font-semibold text-slate-800">{farm.irrigation_type}</span>
          </div>
        </div>
      </div>

      <div className="pt-2 flex items-center justify-between gap-2 border-t border-slate-100">
        <Link
          to={`/farms/${farm.id}`}
          className="text-xs font-semibold text-agri-700 hover:text-agri-800 flex items-center gap-1 transition"
        >
          <span>View Farm & Get Advisory</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
