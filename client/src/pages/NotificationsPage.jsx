import React, { useState, useEffect } from "react";
import { api } from "../api/client";
import { NotificationList } from "../components/notifications/NotificationList";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { Bell } from "lucide-react";

export function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNotifs() {
      try {
        const data = await api.get("/notifications");
        setNotifications(data.notifications || []);
      } catch (err) {
        console.error("Load notifications error:", err);
      } finally {
        setLoading(false);
      }
    }
    loadNotifs();
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications(prev =>
        prev.map(n => (n.id === id ? { ...n, is_read: true } : n))
      );
    } catch (err) {
      console.error("Mark read error:", err);
    }
  };

  if (loading) return <LoadingSpinner message="Loading notifications..." />;

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Bell className="w-6 h-6 text-amber-600" />
          Field Alerts & Weather Notifications
        </h1>
        <p className="text-xs text-slate-500 mt-1">Time-sensitive agronomic warnings, weather risks, and mandi price updates.</p>
      </div>

      <NotificationList notifications={notifications} onMarkRead={handleMarkRead} />
    </div>
  );
}
