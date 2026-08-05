import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { ErrorBanner } from "../components/common/ErrorBanner";
import { FarmForm } from "../components/farms/FarmForm";
import {
  Tractor,
  MapPin,
  Mountain,
  Droplets,
  Sprout,
  TestTube,
  Bug,
  CloudSun,
  TrendingUp,
  Edit,
  Trash2
} from "lucide-react";

export function FarmDetailPage() {
  const { farmId } = useParams();
  const navigate = useNavigate();

  const [farm, setFarm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadFarm() {
      try {
        const data = await api.get(`/farms/${farmId}`);
        setFarm(data.farm);
      } catch (err) {
        setError(err.message || "Failed to load farm profile");
      } finally {
        setLoading(false);
      }
    }
    loadFarm();
  }, [farmId]);

  const handleUpdate = async (formData) => {
    setSaving(true);
    try {
      const data = await api.patch(`/farms/${farmId}`, formData);
      setFarm(data.farm);
      setIsEditing(false);
    } catch (err) {
      setError(err.message || "Failed to update farm");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this farm profile? All past advisory data for this farm will be removed.")) {
      try {
        await api.delete(`/farms/${farmId}`);
        navigate("/farms");
      } catch (err) {
        setError(err.message || "Failed to delete farm");
      }
    }
  };

  if (loading) return <LoadingSpinner message="Loading farm details..." />;
  if (error) return <ErrorBanner message={error} />;
  if (!farm) return null;

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-agri-100 text-agri-700 flex items-center justify-center shrink-0">
            <Tractor className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{farm.farm_name}</h1>
            <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>{farm.village ? `${farm.village}, ` : ""}{farm.district}, {farm.state}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="text-xs font-semibold px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 transition flex items-center gap-1.5"
          >
            <Edit className="w-3.5 h-3.5" />
            <span>{isEditing ? "Cancel Edit" : "Edit Profile"}</span>
          </button>
          <button
            onClick={handleDelete}
            className="text-xs font-semibold px-3.5 py-2 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-600 transition flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {isEditing ? (
        <FarmForm
          initialData={farm}
          onSubmit={handleUpdate}
          loading={saving}
          buttonLabel="Update Farm Profile"
        />
      ) : (
        <>
          {/* Farm Key Metadata Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 p-4 rounded-2xl">
              <span className="text-[11px] text-slate-400 font-medium block">Land Acreage</span>
              <span className="text-xl font-extrabold text-slate-900">{farm.land_size_acres} Acres</span>
            </div>
            <div className="bg-white border border-slate-200 p-4 rounded-2xl">
              <span className="text-[11px] text-slate-400 font-medium block flex items-center gap-1">
                <Mountain className="w-3 h-3 text-slate-500" /> Soil Profile
              </span>
              <span className="text-xl font-extrabold text-slate-900">{farm.soil_type}</span>
            </div>
            <div className="bg-white border border-slate-200 p-4 rounded-2xl">
              <span className="text-[11px] text-slate-400 font-medium block flex items-center gap-1">
                <Droplets className="w-3 h-3 text-slate-500" /> Irrigation Source
              </span>
              <span className="text-xl font-extrabold text-slate-900">{farm.irrigation_type}</span>
            </div>
            <div className="bg-white border border-slate-200 p-4 rounded-2xl">
              <span className="text-[11px] text-slate-400 font-medium block">Current Season</span>
              <span className="text-xl font-extrabold text-slate-900 capitalize">{farm.current_season}</span>
            </div>
          </div>

          {/* Quick Launch Advisory Actions */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-4">Launch AI Advisory for {farm.farm_name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <Link
                to={`/advisory/crop-selection/new?farmId=${farm.id}`}
                className="p-4 border border-slate-200 hover:border-emerald-400 rounded-2xl bg-emerald-50/40 hover:bg-emerald-50 transition group"
              >
                <Sprout className="w-6 h-6 text-emerald-600 mb-2 group-hover:scale-110 transition" />
                <h3 className="font-bold text-slate-900 text-sm">Crop Selection</h3>
                <p className="text-[11px] text-slate-500 mt-1">Get suitable crops</p>
              </Link>

              <Link
                to={`/advisory/fertilizer/new?farmId=${farm.id}`}
                className="p-4 border border-slate-200 hover:border-amber-400 rounded-2xl bg-amber-50/40 hover:bg-amber-50 transition group"
              >
                <TestTube className="w-6 h-6 text-amber-600 mb-2 group-hover:scale-110 transition" />
                <h3 className="font-bold text-slate-900 text-sm">Soil & Fertilizer</h3>
                <p className="text-[11px] text-slate-500 mt-1">NPK & dosage plan</p>
              </Link>

              <Link
                to={`/advisory/disease/new?farmId=${farm.id}`}
                className="p-4 border border-slate-200 hover:border-rose-400 rounded-2xl bg-rose-50/40 hover:bg-rose-50 transition group"
              >
                <Bug className="w-6 h-6 text-rose-600 mb-2 group-hover:scale-110 transition" />
                <h3 className="font-bold text-slate-900 text-sm">Pest & Disease</h3>
                <p className="text-[11px] text-slate-500 mt-1">Photo diagnosis</p>
              </Link>

              <Link
                to={`/advisory/irrigation/new?farmId=${farm.id}`}
                className="p-4 border border-slate-200 hover:border-blue-400 rounded-2xl bg-blue-50/40 hover:bg-blue-50 transition group"
              >
                <CloudSun className="w-6 h-6 text-blue-600 mb-2 group-hover:scale-110 transition" />
                <h3 className="font-bold text-slate-900 text-sm">Irrigation & Weather</h3>
                <p className="text-[11px] text-slate-500 mt-1">7-day schedule</p>
              </Link>

              <Link
                to={`/advisory/market/new?farmId=${farm.id}`}
                className="p-4 border border-slate-200 hover:border-purple-400 rounded-2xl bg-purple-50/40 hover:bg-purple-50 transition group"
              >
                <TrendingUp className="w-6 h-6 text-purple-600 mb-2 group-hover:scale-110 transition" />
                <h3 className="font-bold text-slate-900 text-sm">Market Price</h3>
                <p className="text-[11px] text-slate-500 mt-1">Mandi price quotes</p>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
