import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api/client";
import { AdvisoryReportCard } from "../components/advisory/AdvisoryReportCard";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { ErrorBanner } from "../components/common/ErrorBanner";
import { ArrowLeft } from "lucide-react";

export function AdvisoryReportPage() {
  const { advisoryId } = useParams();
  const [advisory, setAdvisory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAdvisory() {
      try {
        const data = await api.get(`/advisory/${advisoryId}`);
        setAdvisory(data.advisory);
      } catch (err) {
        setError(err.message || "Failed to load advisory report");
      } finally {
        setLoading(false);
      }
    }
    fetchAdvisory();
  }, [advisoryId]);

  if (loading) return <LoadingSpinner message="Loading your AI report..." />;
  if (error) return <ErrorBanner message={error} />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          to="/history"
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-xl transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Advisory History</span>
        </Link>
      </div>

      <AdvisoryReportCard advisory={advisory} />
    </div>
  );
}
