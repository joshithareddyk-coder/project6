import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { useAdvisory } from "../hooks/useAdvisory";
import { AdvisoryTypeSelector } from "../components/advisory/AdvisoryTypeSelector";
import { CropSelectionForm } from "../components/advisory/CropSelectionForm";
import { SoilFertilizerForm } from "../components/advisory/SoilFertilizerForm";
import { PestDiseaseForm } from "../components/advisory/PestDiseaseForm";
import { IrrigationForm } from "../components/advisory/IrrigationForm";
import { MarketPriceForm } from "../components/advisory/MarketPriceForm";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { ErrorBanner } from "../components/common/ErrorBanner";
import { Sparkles, Tractor } from "lucide-react";

export function AdvisoryNewPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const preSelectedFarmId = searchParams.get("farmId");

  const [farms, setFarms] = useState([]);
  const [selectedFarmId, setSelectedFarmId] = useState(preSelectedFarmId || "");
  const [selectedType, setSelectedType] = useState("crop_selection");
  const [selectedEndpoint, setSelectedEndpoint] = useState("crop-selection");
  const [loadingFarms, setLoadingFarms] = useState(true);

  const { submitAdvisory, loading: submitting, error, setError } = useAdvisory();

  useEffect(() => {
    async function loadFarms() {
      try {
        const data = await api.get("/farms");
        const farmList = data.farms || [];
        setFarms(farmList);
        if (farmList.length > 0 && !selectedFarmId) {
          setSelectedFarmId(farmList[0].id);
        }
      } catch (err) {
        console.error("Load farms error:", err);
      } finally {
        setLoadingFarms(false);
      }
    }
    loadFarms();
  }, []);

  const handleSelectType = (typeId, endpoint) => {
    setSelectedType(typeId);
    setSelectedEndpoint(endpoint);
  };

  const handleFormSubmit = async (payload) => {
    try {
      const result = await submitAdvisory(selectedEndpoint, payload);
      if (result && result.id) {
        navigate(`/advisory/${result.id}`);
      }
    } catch (err) {
      // Handled inside hook
    }
  };

  if (loadingFarms) {
    return <LoadingSpinner message="Loading farm configuration..." />;
  }

  const selectedFarm = farms.find(f => f.id === selectedFarmId) || farms[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-agri-600" />
          Request New AI Agronomy Advisory
        </h1>
        <p className="text-xs text-slate-500 mt-1">Select your target farm profile and advisory module below.</p>
      </div>

      <ErrorBanner message={error} onRetry={() => setError(null)} />

      {/* Farm Selector Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-2 text-slate-700 text-xs font-semibold">
          <Tractor className="w-4 h-4 text-agri-600" />
          <span>Active Farm Context:</span>
        </div>
        {farms.length > 0 ? (
          <select
            value={selectedFarmId}
            onChange={(e) => setSelectedFarmId(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 font-semibold text-xs text-slate-800"
          >
            {farms.map((f) => (
              <option key={f.id} value={f.id}>
                {f.farm_name} ({f.land_size_acres} Acres, {f.soil_type} Soil, {f.district})
              </option>
            ))}
          </select>
        ) : (
          <p className="text-xs text-rose-600 font-semibold">No farms found. Please create a farm first.</p>
        )}
      </div>

      {/* Advisory Module Selector */}
      <AdvisoryTypeSelector selectedType={selectedType} onSelect={handleSelectType} />

      {/* Form Dispatcher */}
      {submitting ? (
        <LoadingSpinner message="Consulting Gemini 2.5 Flash Agronomist SDK..." />
      ) : selectedFarm ? (
        <div className="pt-2">
          {selectedType === "crop_selection" && (
            <CropSelectionForm farm={selectedFarm} onSubmit={handleFormSubmit} loading={submitting} />
          )}
          {selectedType === "soil_fertilizer" && (
            <SoilFertilizerForm farm={selectedFarm} onSubmit={handleFormSubmit} loading={submitting} />
          )}
          {selectedType === "pest_disease" && (
            <PestDiseaseForm farm={selectedFarm} onSubmit={handleFormSubmit} loading={submitting} />
          )}
          {selectedType === "irrigation_weather" && (
            <IrrigationForm farm={selectedFarm} onSubmit={handleFormSubmit} loading={submitting} />
          )}
          {selectedType === "market_price" && (
            <MarketPriceForm farm={selectedFarm} onSubmit={handleFormSubmit} loading={submitting} />
          )}
        </div>
      ) : null}
    </div>
  );
}
