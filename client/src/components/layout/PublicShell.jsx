import React from "react";
import { Link, Outlet } from "react-router-dom";
import { Sprout } from "lucide-react";

export function PublicShell() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-agri-600 flex items-center justify-center text-white shadow-md">
              <Sprout className="w-5 h-5" />
            </div>
            <span className="font-bold text-white text-lg tracking-tight">AgriAdvisor AI</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white px-3 py-1.5 transition">
              Sign In
            </Link>
            <Link to="/register" className="text-sm font-semibold bg-agri-600 hover:bg-agri-700 text-white px-4 py-2 rounded-xl transition shadow-md">
              Get Started Free
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-slate-800 py-8 bg-slate-950 text-slate-400 text-xs text-center">
        <p>© 2026 AgriAdvisor AI Platform. Empowering farmers with Gemini 2.5 Flash Intelligence.</p>
      </footer>
    </div>
  );
}
