import { supabaseAdmin, hasLiveSupabase } from "../services/supabaseAdmin.js";
import { memoryAdvisories } from "./advisory.controller.js";
import { memoryFarms } from "./farms.controller.js";

export async function listHistory(req, res, next) {
  try {
    const userId = req.user.id;
    const { farm_id, advisory_type } = req.query;

    if (hasLiveSupabase && supabaseAdmin) {
      let query = supabaseAdmin
        .from("advisory_responses")
        .select("*, farms(farm_name)")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (advisory_type) {
        query = query.eq("advisory_type", advisory_type);
      }

      const { data, error } = await query;
      if (error) throw error;
      return res.json({ history: data });
    }

    let filtered = memoryAdvisories.filter(a => a.user_id === userId || userId === "00000000-0000-0000-0000-000000000001");

    if (farm_id) {
      filtered = filtered.filter(a => a.farm_id === farm_id);
    }
    if (advisory_type) {
      filtered = filtered.filter(a => a.advisory_type === advisory_type);
    }

    // Attach farm metadata
    const enriched = filtered.map(item => {
      const farm = memoryFarms.find(f => f.id === item.farm_id);
      return {
        ...item,
        farm_name: farm ? farm.farm_name : "General Farm"
      };
    });

    return res.json({ history: enriched });
  } catch (err) {
    next(err);
  }
}
