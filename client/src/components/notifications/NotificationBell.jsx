import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Bell } from "lucide-react";
import { api } from "../../api/client";

export function NotificationBell() {
  const [unreadCount, setUnreadCount] = useState(2);

  useEffect(() => {
    async function fetchNotifs() {
      try {
        const data = await api.get("/notifications");
        if (data.notifications) {
          const unread = data.notifications.filter(n => !n.is_read).length;
          setUnreadCount(unread);
        }
      } catch (e) {
        // Silent fail for header badge
      }
    }
    fetchNotifs();
  }, []);

  return (
    <Link
      to="/notifications"
      className="relative p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
      title="View Alerts & Notifications"
    >
      <Bell className="w-5 h-5" />
      {unreadCount > 0 && (
        <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white font-bold text-[10px] rounded-full flex items-center justify-center animate-pulse">
          {unreadCount}
        </span>
      )}
    </Link>
  );
}
