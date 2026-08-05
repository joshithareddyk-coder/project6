import { supabaseAdmin, hasLiveSupabase } from "../services/supabaseAdmin.js";

const memoryProfile = {
  id: "00000000-0000-0000-0000-000000000001",
  full_name: "Kisan Ramesh Kumar",
  phone: "+91 98765 43210",
  preferred_language: "en",
  state: "Telangana",
  district: "Karimnagar",
  created_at: new Date(Date.now() - 60 * 86400000).toISOString(),
  updated_at: new Date().toISOString()
};

export async function getProfile(req, res, next) {
  try {
    const userId = req.user.id;

    if (hasLiveSupabase && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (!error && data) {
        return res.json({ profile: data });
      }
    }

    return res.json({ profile: { ...memoryProfile, id: userId } });
  } catch (err) {
    next(err);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const userId = req.user.id;
    const { full_name, phone, preferred_language, state, district } = req.body;

    const updates = {
      ...(full_name && { full_name }),
      ...(phone !== undefined && { phone }),
      ...(preferred_language && { preferred_language }),
      ...(state !== undefined && { state }),
      ...(district !== undefined && { district }),
      updated_at: new Date().toISOString()
    };

    if (hasLiveSupabase && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from("profiles")
        .update(updates)
        .eq("id", userId)
        .select()
        .single();

      if (error) throw error;
      return res.json({ profile: data });
    }

    Object.assign(memoryProfile, updates);
    return res.json({ profile: { ...memoryProfile, id: userId } });
  } catch (err) {
    next(err);
  }
}
