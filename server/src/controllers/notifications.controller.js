import { supabaseAdmin, hasLiveSupabase } from "../services/supabaseAdmin.js";
import { v4 as uuidv4 } from "uuid";

export const memoryNotifications = [
  {
    id: "n0000000-0000-0000-0000-000000000001",
    user_id: "00000000-0000-0000-0000-000000000001",
    farm_id: "f0000000-0000-0000-0000-000000000001",
    title: "🌧️ Rainfall Advisory (48h)",
    message: "Heavy rain (25mm) forecasted in Karimnagar in 48 hours. Delay urea fertilizer top-dressing to prevent nutrient leaching.",
    severity: "warning",
    is_read: false,
    created_at: new Date(Date.now() - 2 * 3600000).toISOString()
  },
  {
    id: "n0000000-0000-0000-0000-000000000002",
    user_id: "00000000-0000-0000-0000-000000000001",
    farm_id: "f0000000-0000-0000-0000-000000000002",
    title: "📈 Mandi Price Alert: Wheat",
    message: "Ludhiana APMC mandi wheat quotes increased by ₹80/Quintal reaching ₹2,380. Good window for partial stock liquidation.",
    severity: "info",
    is_read: false,
    created_at: new Date(Date.now() - 14 * 3600000).toISOString()
  }
];

export async function listNotifications(req, res, next) {
  try {
    const userId = req.user.id;

    if (hasLiveSupabase && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from("notifications")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (!error && data) {
        return res.json({ notifications: data });
      }
    }

    return res.json({ notifications: memoryNotifications });
  } catch (err) {
    next(err);
  }
}

export async function markNotificationRead(req, res, next) {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    if (hasLiveSupabase && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from("notifications")
        .update({ is_read: true })
        .eq("id", id)
        .eq("user_id", userId)
        .select()
        .single();

      if (error) throw error;
      return res.json({ notification: data });
    }

    const notif = memoryNotifications.find(n => n.id === id);
    if (notif) {
      notif.is_read = true;
    }
    return res.json({ success: true, notification: notif });
  } catch (err) {
    next(err);
  }
}
