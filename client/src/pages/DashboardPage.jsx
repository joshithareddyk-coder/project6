import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../api/client";
import { DashboardSummary } from "../components/dashboard/DashboardSummary";
import { RecentAdvisories } from "../components/dashboard/RecentAdvisories";
import { AlertsPanel } from "../components/dashboard/AlertsPanel";
import { FarmList } from "../components/farms/FarmList";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { Plus, Sparkles } from "lucide-react";

export function DashboardPage() {
  const { profile } = useAuth();
  const [farms, setFarms] = useState([]);
  const [advisories, setAdvisories] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [farmsRes, historyRes, notifRes] = await Promise.all([
          api.get("/farms"),
          api.get("/history"),
          api.get("/notifications")
        ]);

        setFarms(farmsRes.farms || []);
        setAdvisories(historyRes.history || []);
        setNotifications(notifRes.notifications || []);
      } catch (err) {
        console.error("Dashboard data load error:", err);
      } finally {
        setLoading(false);
      }
    }

    loadDashboardData();
  }, []);

  if (loading) {
    return <LoadingSpinner message="Loading your farmer dashboard..." />;
  }

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-agri-800 to-agri-950 text-white rounded-3xl p-6 md:p-8 shadow-md flex flex-wrap items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-agri-400">Farmer Command Center</span>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mt-1">
            Namaste, {profile?.full_name || "Kisan"} 👋
          </h1>
          <p className="text-xs md:text-sm text-slate-300 mt-1 max-w-xl">
            Welcome to AgriAdvisor AI. Select a farm below to launch instant AI-driven crop selection, fertilizer scheduling, disease diagnosis, or mandi price guidance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/farms/new"
            className="bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-4 py-2.5 rounded-xl border border-white/20 transition flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Farm</span>
          </Link>
          <Link
            to="/advisory/crop-selection/new"
            className="bg-agri-600 hover:bg-agri-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition shadow-lg flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>Get AI Advisory</span>
          </Link>
        </div>
      </div>

      {/* Summary Metrics */}
      <DashboardSummary
        farmCount={farms.length}
        advisoryCount={advisories.length}
        alertCount={notifications.filter(n => !n.is_read).length}
      />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">Your Registered Farm Profiles</h2>
              <Link to="/farms" className="text-xs font-semibold text-agri-600 hover:underline">
                Manage Farms ({farms.length})
              </Link>
            </div>
            <FarmList farms={farms} />
          </div>

          <RecentAdvisories advisories={advisories} />
        </div>

        <div>
          <AlertsPanel notifications={notifications} />
        </div>
      </div>
    </div>
  );
}
