import React from "react";
import { Loader2 } from "lucide-react";

export function LoadingSpinner({ message = "Consulting AgriAdvisor AI..." }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <div className="relative">
        <div className="w-16 h-16 rounded-full bg-agri-100 animate-ping opacity-75 absolute"></div>
        <div className="w-16 h-16 rounded-full bg-agri-600 flex items-center justify-center text-white relative shadow-lg">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      </div>
      <p className="mt-4 font-semibold text-slate-800 text-lg">{message}</p>
      <p className="text-xs text-slate-500 max-w-sm mt-1">
        Analyzing farm soil, seasonal patterns, agrometeorological forecast, and regional market economics...
      </p>
    </div>
  );
}
