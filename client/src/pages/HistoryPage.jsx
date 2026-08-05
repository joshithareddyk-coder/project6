import React, { useState, useEffect } from "react";
import { api } from "../api/client";
import { HistoryFilters } from "../components/history/HistoryFilters";
import { HistoryTable } from "../components/history/HistoryTable";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { History } from "lucide-react";

export function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [farms, setFarms] = useState([]);
  const [selectedFarm, setSelectedFarm] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [farmsRes, historyRes] = await Promise.all([
          api.get("/farms"),
          api.get("/history")
        ]);
        setFarms(farmsRes.farms || []);
        setHistory(historyRes.history || []);
      } catch (err) {
        console.error("Load history error:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) return <LoadingSpinner message="Loading advisory history logs..." />;

  const filteredHistory = history.filter(item => {
    if (selectedFarm && item.farm_id !== selectedFarm) return false;
    if (selectedType && item.advisory_type !== selectedType) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <History className="w-6 h-6 text-agri-600" />
          Advisory Report History
        </h1>
        <p className="text-xs text-slate-500 mt-1">Browse, filter, and revisit past AI advisory reports generated for your farms.</p>
      </div>

      <HistoryFilters
        farms={farms}
        selectedFarm={selectedFarm}
        selectedType={selectedType}
        onFarmChange={setSelectedFarm}
        onTypeChange={setSelectedType}
      />

      <HistoryTable items={filteredHistory} />
    </div>
  );
}
