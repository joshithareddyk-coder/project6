import React from "react";
import { Link } from "react-router-dom";
import { Sprout, TestTube, Bug, CloudSun, TrendingUp, CheckCircle, ArrowRight, ShieldCheck } from "lucide-react";

export function LandingPage() {
  const features = [
    {
      icon: Sprout,
      title: "Crop Selection Advisory",
      desc: "Ranked crop recommendations optimized for your specific soil type, water source, land size, and target season."
    },
    {
      icon: TestTube,
      title: "Soil & Fertilizer Planning",
      desc: "Custom N-P-K nutrient calculations and stage-by-stage compound dosage application timetables."
    },
    {
      icon: Bug,
      title: "Pest & Disease Image Diagnosis",
      desc: "Multimodal Gemini 2.5 Flash analysis of crop/leaf photos for immediate organic and targeted chemical remedies."
    },
    {
      icon: CloudSun,
      title: "Weather-Driven Irrigation",
      desc: "7-day localized irrigation schedules and proactive alert warnings for heavy rain, frost, and drought stress."
    },
    {
      icon: TrendingUp,
      title: "Market Mandi Price Insights",
      desc: "Regional price benchmarks, short-term trend directions, and strategic sell vs. hold recommendations."
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden text-center max-w-5xl mx-auto px-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-agri-900/60 border border-agri-700/50 text-agri-400 text-xs font-semibold mb-6">
          <ShieldCheck className="w-4 h-4 text-agri-400" />
          Powered by Gemini 2.5 Flash Agronomy Intelligence
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Precision Agronomic Advisory for Every Farmer's Field
        </h1>
        <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Transform your farm yield and profitability. Receive structured, explainable AI guidance on crop selection, soil nutrients, leaf disease identification, weather irrigation, and mandi pricing — in under two minutes.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/register"
            className="bg-agri-600 hover:bg-agri-700 text-white font-bold text-base px-8 py-3.5 rounded-2xl transition shadow-xl flex items-center gap-2"
          >
            <span>Start Free Advisory</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/login"
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-base px-6 py-3.5 rounded-2xl border border-slate-700 transition"
          >
            Sign In to Account
          </Link>
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Five Advisory Engines in One Platform</h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-2">Tailored agronomy intelligence built for South Asian farming conditions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-6 flex flex-col justify-between hover:border-agri-500/50 transition group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-agri-950 text-agri-400 border border-agri-800 flex items-center justify-center mb-4 group-hover:scale-110 transition">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-white text-base mb-2">{feat.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Value Proposition Grid */}
      <section className="max-w-5xl mx-auto px-6 bg-slate-950 border border-slate-800 rounded-3xl p-8 md:p-12 text-slate-300">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Why Farmers Trust AgriAdvisor AI</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="space-y-2">
            <CheckCircle className="w-5 h-5 text-agri-500" />
            <h4 className="font-bold text-white text-sm">Grounded Soil Rationale</h4>
            <p className="text-slate-400">All dosage calculations are backed by specific soil type profiles and land size constraints.</p>
          </div>
          <div className="space-y-2">
            <CheckCircle className="w-5 h-5 text-agri-500" />
            <h4 className="font-bold text-white text-sm">Organic & Bio-Remedies</h4>
            <p className="text-slate-400">Every pest/disease diagnosis provides biological treatment alternatives alongside chemical options.</p>
          </div>
          <div className="space-y-2">
            <CheckCircle className="w-5 h-5 text-agri-500" />
            <h4 className="font-bold text-white text-sm">Multi-Language UI</h4>
            <p className="text-slate-400">Native rendering in English, Hindi (हिंदी), and Telugu (తెలుగు) for accessible field operation.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
