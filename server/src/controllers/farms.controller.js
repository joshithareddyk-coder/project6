import { supabaseAdmin, hasLiveSupabase } from "../services/supabaseAdmin.js";
import { v4 as uuidv4 } from "uuid";

// In-memory store for fallback dev mode
const memoryFarms = [
  {
    id: "f0000000-0000-0000-0000-000000000001",
    user_id: "00000000-0000-0000-0000-000000000001",
    farm_name: "Green Valley Farm",
    state: "Telangana",
    district: "Karimnagar",
    village: "Ramnagar",
    latitude: 18.4386,
    longitude: 79.1288,
    land_size_acres: 4.5,
    soil_type: "Black",
    irrigation_type: "Borewell",
    current_season: "kharif",
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
    updated_at: new Date(Date.now() - 30 * 86400000).toISOString()
  },
  {
    id: "f0000000-0000-0000-0000-000000000002",
    user_id: "00000000-0000-0000-0000-000000000001",
    farm_name: "Sunshine Organic Acres",
    state: "Punjab",
    district: "Ludhiana",
    village: "Jagraon",
    latitude: 30.9010,
    longitude: 75.8573,
    land_size_acres: 6.0,
    soil_type: "Alluvial",
    irrigation_type: "Canal",
    current_season: "rabi",
    created_at: new Date(Date.now() - 15 * 86400000).toISOString(),
    updated_at: new Date(Date.now() - 15 * 86400000).toISOString()
  }
];

export async function listFarms(req, res, next) {
  try {
    const userId = req.user.id;

    if (hasLiveSupabase && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from("farms")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return res.json({ farms: data });
    }

    const userFarms = memoryFarms.filter(f => f.user_id === userId || userId === "00000000-0000-0000-0000-000000000001");
    return res.json({ farms: userFarms });
  } catch (err) {
    next(err);
  }
}

export async function getFarm(req, res, next) {
  try {
    const { farmId } = req.params;
    const userId = req.user.id;

    if (hasLiveSupabase && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from("farms")
        .select("*")
        .eq("id", farmId)
        .eq("user_id", userId)
        .single();

      if (error || !data) {
        return res.status(404).json({ error: { code: "NOT_FOUND", message: "Farm not found" } });
      }
      return res.json({ farm: data });
    }

    const farm = memoryFarms.find(f => f.id === farmId);
    if (!farm) {
      return res.status(404).json({ error: { code: "NOT_FOUND", message: "Farm not found" } });
    }
    return res.json({ farm });
  } catch (err) {
    next(err);
  }
}

export async function createFarm(req, res, next) {
  try {
    const userId = req.user.id;
    const farmData = {
      ...req.validatedBody,
      user_id: userId,
    };

    if (hasLiveSupabase && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from("farms")
        .insert([farmData])
        .select()
        .single();

      if (error) throw error;
      return res.status(201).json({ farm: data });
    }

    const newFarm = {
      id: uuidv4(),
      ...farmData,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    memoryFarms.unshift(newFarm);
    return res.status(201).json({ farm: newFarm });
  } catch (err) {
    next(err);
  }
}

export async function updateFarm(req, res, next) {
  try {
    const { farmId } = req.params;
    const userId = req.user.id;
    const updates = req.validatedBody;

    if (hasLiveSupabase && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from("farms")
        .update(updates)
        .eq("id", farmId)
        .eq("user_id", userId)
        .select()
        .single();

      if (error || !data) {
        return res.status(404).json({ error: { code: "NOT_FOUND", message: "Farm not found or unauthorized" } });
      }
      return res.json({ farm: data });
    }

    const idx = memoryFarms.findIndex(f => f.id === farmId);
    if (idx === -1) {
      return res.status(404).json({ error: { code: "NOT_FOUND", message: "Farm not found" } });
    }
    memoryFarms[idx] = {
      ...memoryFarms[idx],
      ...updates,
      updated_at: new Date().toISOString()
    };
    return res.json({ farm: memoryFarms[idx] });
  } catch (err) {
    next(err);
  }
}

export async function deleteFarm(req, res, next) {
  try {
    const { farmId } = req.params;
    const userId = req.user.id;

    if (hasLiveSupabase && supabaseAdmin) {
      const { error } = await supabaseAdmin
        .from("farms")
        .delete()
        .eq("id", farmId)
        .eq("user_id", userId);

      if (error) throw error;
      return res.json({ success: true, message: "Farm deleted successfully" });
    }

    const idx = memoryFarms.findIndex(f => f.id === farmId);
    if (idx !== -1) {
      memoryFarms.splice(idx, 1);
    }
    return res.json({ success: true, message: "Farm deleted successfully" });
  } catch (err) {
    next(err);
  }
}

export { memoryFarms };
