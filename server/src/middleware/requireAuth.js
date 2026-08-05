import { supabaseAdmin, hasLiveSupabase } from "../services/supabaseAdmin.js";

export async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: { code: "UNAUTHORIZED", message: "Missing or invalid Authorization header" } });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: { code: "UNAUTHORIZED", message: "Bearer token missing" } });
  }

  // Live Supabase token verification
  if (hasLiveSupabase && supabaseAdmin) {
    try {
      const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);
      if (error || !user) {
        return res.status(401).json({ error: { code: "UNAUTHORIZED", message: "Invalid or expired session token" } });
      }
      req.user = user;
      return next();
    } catch (err) {
      console.error("Auth verification failed:", err.message);
      return res.status(401).json({ error: { code: "UNAUTHORIZED", message: "Authentication failed" } });
    }
  }

  // Development/Mock Mode user session decoding
  try {
    let mockUser = {
      id: "00000000-0000-0000-0000-000000000001",
      email: "farmer.demo@agri.org",
      user_metadata: { full_name: "Kisan Ramesh Kumar" }
    };

    if (token.startsWith("mock-token-")) {
      const parts = token.split("-");
      if (parts[2]) {
        mockUser.id = parts[2];
      }
    }
    req.user = mockUser;
    return next();
  } catch (e) {
    return res.status(401).json({ error: { code: "UNAUTHORIZED", message: "Invalid mock token" } });
  }
}
