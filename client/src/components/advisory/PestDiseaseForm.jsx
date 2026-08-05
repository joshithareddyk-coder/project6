import React, { useState } from "react";
import { ImageUploader } from "../common/ImageUploader";
import { Bug } from "lucide-react";

export function PestDiseaseForm({ farm, onSubmit, loading }) {
  const [cropName, setCropName] = useState("Paddy (Rice)");
  const [symptomNotes, setSymptomNotes] = useState("");
  const [images, setImages] = useState([]);
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!cropName) {
      setError("Please specify the crop name.");
      return;
    }
    setError(null);

    const formData = new FormData();
    formData.append("farm_id", farm.id);
    formData.append("crop_name", cropName);
    formData.append("symptom_notes", symptomNotes);
    formData.append("language", "en");

    images.forEach((file) => {
      formData.append("images", file);
    });

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
      <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-xs text-rose-900">
        <p className="font-semibold">Multimodal AI Diagnosis:</p>
        <p className="mt-0.5">Upload clear photos of affected leaves, stems, or fruits for visual pest & disease identification.</p>
      </div>

      {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Crop Name *</label>
        <input
          type="text"
          value={cropName}
          onChange={(e) => setCropName(e.target.value)}
          placeholder="e.g. Paddy, Tomato, Cotton, Wheat"
          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Upload Leaf / Crop Photos</label>
        <ImageUploader files={images} onChange={setImages} maxFiles={5} />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Observed Symptoms / Description</label>
        <textarea
          rows={3}
          value={symptomNotes}
          onChange={(e) => setSymptomNotes(e.target.value)}
          placeholder="Describe symptoms (e.g. yellow spots on lower leaves, brown lesions, caterpillars noticed)..."
          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
        />
      </div>

      <div className="pt-2 flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white font-semibold text-xs px-6 py-2.5 rounded-xl transition shadow-md flex items-center gap-2"
        >
          <Bug className="w-4 h-4" />
          <span>{loading ? "Analyzing Image with Gemini..." : "Run AI Disease Diagnosis"}</span>
        </button>
      </div>
    </form>
  );
}
