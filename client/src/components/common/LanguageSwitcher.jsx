import React from "react";
import { Globe } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export function LanguageSwitcher({ currentLanguage, onChange }) {
  const { profile, updateProfileState } = useAuth();
  const selected = currentLanguage || profile?.preferred_language || "en";

  const handleSelect = (lang) => {
    if (onChange) onChange(lang);
    updateProfileState({ preferred_language: lang });
  };

  return (
    <div className="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1 shadow-sm text-xs">
      <Globe className="w-3.5 h-3.5 text-slate-500 ml-1.5" />
      <button
        type="button"
        onClick={() => handleSelect("en")}
        className={`px-2 py-1 rounded font-medium transition ${
          selected === "en" ? "bg-agri-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
        }`}
      >
        English
      </button>
      <button
        type="button"
        onClick={() => handleSelect("hi")}
        className={`px-2 py-1 rounded font-medium transition ${
          selected === "hi" ? "bg-agri-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
        }`}
      >
        हिंदी
      </button>
      <button
        type="button"
        onClick={() => handleSelect("te")}
        className={`px-2 py-1 rounded font-medium transition ${
          selected === "te" ? "bg-agri-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
        }`}
      >
        తెలుగు
      </button>
    </div>
  );
}
