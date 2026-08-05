import React from "react";
import { Link } from "react-router-dom";
import { Sprout } from "lucide-react";

export function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6">
      <div className="w-16 h-16 rounded-3xl bg-agri-100 text-agri-700 flex items-center justify-center mb-4 shadow-sm">
        <Sprout className="w-8 h-8" />
      </div>
      <h1 className="text-4xl font-extrabold text-slate-900">404 — Page Not Found</h1>
      <p className="text-xs text-slate-500 max-w-sm mt-2 mb-6">
        The requested advisory route or page does not exist or may have been moved.
      </p>
      <Link
        to="/dashboard"
        className="bg-agri-600 hover:bg-agri-700 text-white font-semibold text-xs px-6 py-2.5 rounded-xl transition shadow-md"
      >
        Return to Farmer Dashboard
      </Link>
    </div>
  );
}
