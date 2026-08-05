import React from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { PublicShell } from "./components/layout/PublicShell";
import { AppShell } from "./components/layout/AppShell";
import { ProtectedRoute } from "./components/layout/ProtectedRoute";

import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { ForgotPasswordForm } from "./components/auth/ForgotPasswordForm";

import { DashboardPage } from "./pages/DashboardPage";
import { FarmsPage } from "./pages/FarmsPage";
import { FarmDetailPage } from "./pages/FarmDetailPage";
import { FarmForm } from "./components/farms/FarmForm";

import { AdvisoryNewPage } from "./pages/AdvisoryNewPage";
import { AdvisoryReportPage } from "./pages/AdvisoryReportPage";
import { HistoryPage } from "./pages/HistoryPage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { NotFoundPage } from "./pages/NotFoundPage";

import { api } from "./api/client";

function NewFarmPageWrapper() {
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(false);

  const handleCreate = async (formData) => {
    setLoading(true);
    try {
      const res = await api.post("/farms", formData);
      if (res.farm?.id) {
        navigate(`/farms/${res.farm.id}`);
      } else {
        navigate("/farms");
      }
    } catch (e) {
      alert(e.message || "Failed to create farm profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Add New Farm Profile</h1>
        <p className="text-xs text-slate-500 mt-1">Specify your field's soil type, location, land acreage, and water access.</p>
      </div>
      <FarmForm onSubmit={handleCreate} loading={loading} buttonLabel="Create Farm Profile" />
    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicShell />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/forgot-password"
            element={
              <div className="min-h-[80vh] flex items-center justify-center p-6">
                <ForgotPasswordForm />
              </div>
            }
          />
        </Route>

        {/* Authenticated Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppShell />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/farms" element={<FarmsPage />} />
            <Route path="/farms/new" element={<NewFarmPageWrapper />} />
            <Route path="/farms/:farmId" element={<FarmDetailPage />} />
            
            <Route path="/advisory/crop-selection/new" element={<AdvisoryNewPage />} />
            <Route path="/advisory/fertilizer/new" element={<AdvisoryNewPage />} />
            <Route path="/advisory/disease/new" element={<AdvisoryNewPage />} />
            <Route path="/advisory/irrigation/new" element={<AdvisoryNewPage />} />
            <Route path="/advisory/market/new" element={<AdvisoryNewPage />} />
            <Route path="/advisory/:advisoryId" element={<AdvisoryReportPage />} />

            <Route path="/history" element={<HistoryPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Route>

        {/* Catch-all 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
