import React from "react";
import { FolderOpen } from "lucide-react";

export function EmptyState({ icon: Icon = FolderOpen, title, description, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white border border-slate-200 border-dashed rounded-2xl">
      <div className="w-14 h-14 rounded-full bg-agri-50 text-agri-600 flex items-center justify-center mb-4">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-base font-semibold text-slate-800">{title}</h3>
      <p className="text-xs text-slate-500 max-w-sm mt-1 mb-6">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="bg-agri-600 hover:bg-agri-700 text-white font-medium text-xs px-4 py-2 rounded-lg transition shadow-xs"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
