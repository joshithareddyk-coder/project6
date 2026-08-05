import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { FarmList } from "../components/farms/FarmList";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { Plus, Tractor } from "lucide-react";

export function FarmsPage() {
  const [farms, setFarms] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchFarms() {
      try {
        const data = await api.get("/farms");
        setFarms(data.farms || []);
      } catch (err) {
        console.error("Fetch farms error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchFarms();
  }, []);

  if (loading) {
    return <LoadingSpinner message="Loading farm profiles..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Tractor className="w-6 h-6 text-agri-600" />
            My Farm Profiles
          </h1>
          <p className="text-xs text-slate-500 mt-1">Manage land area, soil characteristics, and irrigation settings per farm.</p>
        </div>

        <Link
          to="/farms/new"
          className="bg-agri-600 hover:bg-agri-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition shadow-md flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Farm</span>
        </Link>
      </div>

      <FarmList farms={farms} onAddFarm={() => navigate("/farms/new")} />
    </div>
  );
}
