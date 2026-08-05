import React from "react";
import { Sprout, TestTube, Bug, CloudSun, TrendingUp } from "lucide-react";

export function AdvisoryTypeSelector({ selectedType, onSelect }) {
  const types = [
    {
      id: "crop_selection",
      endpoint: "crop-selection",
      title: "Crop Selection",
      desc: "Top ranked crops by soil & season",
      icon: Sprout,
      color: "text-emerald-600 bg-emerald-50 border-emerald-200"
    },
    {
      id: "soil_fertilizer",
      endpoint: "soil-fertilizer",
      title: "Soil & Fertilizer",
      desc: "NPK plan & compound dosages",
      icon: TestTube,
      color: "text-amber-600 bg-amber-50 border-amber-200"
    },
    {
      id: "pest_disease",
      endpoint: "pest-disease",
      title: "Pest & Disease",
      desc: "Photo leaf diagnosis & remedies",
      icon: Bug,
      color: "text-rose-600 bg-rose-50 border-rose-200"
    },
    {
      id: "irrigation_weather",
      endpoint: "irrigation",
      title: "Irrigation & Weather",
      desc: "7-day schedule & risk alerts",
      icon: CloudSun,
      color: "text-blue-600 bg-blue-50 border-blue-200"
    },
    {
      id: "market_price",
      endpoint: "market-price",
      title: "Market Price",
      desc: "Mandi price & sell/hold guidance",
      icon: TrendingUp,
      color: "text-purple-600 bg-purple-50 border-purple-200"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
      {types.map((type) => {
        const Icon = type.icon;
        const isSelected = selectedType === type.id;
        return (
          <button
            key={type.id}
            type="button"
            onClick={() => onSelect(type.id, type.endpoint)}
            className={`p-4 rounded-xl border text-left transition flex flex-col justify-between ${
              isSelected
                ? "border-agri-600 ring-2 ring-agri-600 bg-agri-50/50 shadow-sm"
                : "border-slate-200 hover:border-slate-300 bg-white"
            }`}
          >
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${type.color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 text-sm">{type.title}</h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{type.desc}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
