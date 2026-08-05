import React, { useState } from "react";
import { UploadCloud, X, Image as ImageIcon } from "lucide-react";

export function ImageUploader({ files = [], onChange, maxFiles = 5 }) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState(null);

  const handleFiles = (incomingFiles) => {
    setError(null);
    const valid = [];
    for (const file of incomingFiles) {
      if (!file.type.startsWith("image/")) {
        setError("Only image files (JPEG/PNG) are accepted.");
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError("Each image must be smaller than 5MB.");
        continue;
      }
      valid.push(file);
    }
    const combined = [...files, ...valid].slice(0, maxFiles);
    onChange(combined);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleRemove = (index) => {
    const updated = files.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-6 text-center transition cursor-pointer ${
          dragActive ? "border-agri-600 bg-agri-50" : "border-slate-300 hover:border-agri-500 bg-slate-50/50"
        }`}
      >
        <input
          type="file"
          id="image-upload-input"
          multiple
          accept="image/jpeg,image/png"
          className="hidden"
          onChange={(e) => e.target.files && handleFiles(Array.from(e.target.files))}
        />
        <label htmlFor="image-upload-input" className="cursor-pointer flex flex-col items-center">
          <UploadCloud className="w-10 h-10 text-agri-600 mb-2" />
          <p className="text-sm font-semibold text-slate-700">
            Click to upload or drag & drop leaf/crop photos
          </p>
          <p className="text-xs text-slate-500 mt-1">
            JPEG or PNG, up to {maxFiles} images (Max 5MB each)
          </p>
        </label>
      </div>

      {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

      {files.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {files.map((file, index) => {
            const previewUrl = URL.createObjectURL(file);
            return (
              <div key={index} className="relative group border border-slate-200 rounded-lg overflow-hidden bg-slate-100 aspect-square">
                <img src={previewUrl} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => handleRemove(index)}
                  className="absolute top-1 right-1 bg-slate-900/75 hover:bg-slate-900 text-white rounded-full p-1 transition"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <div className="absolute bottom-0 inset-x-0 bg-slate-900/60 text-white text-[10px] truncate px-1.5 py-0.5">
                  {file.name}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
