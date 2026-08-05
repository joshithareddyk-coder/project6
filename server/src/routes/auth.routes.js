import express from "express";
import { supabaseClient, hasLiveSupabase } from "../services/supabaseAdmin.js";

const router = express.Router();

router.post("/signup", async (req, res, next) => {
  try {
    const { email, password, full_name, state, district, preferred_language } = req.body;

    if (!email || !password || !full_name) {
      return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Email, password, and full_name are required" } });
    }

    if (hasLiveSupabase && supabaseClient) {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name,
            state: state || "",
            district: district || "",
            preferred_language: preferred_language || "en"
          }
        }
      });

      if (error) {
        return res.status(400).json({ error: { code: "AUTH_ERROR", message: error.message } });
      }

      return res.status(201).json({
        user: data.user,
        session: data.session,
        message: "Registration successful"
      });
    }

    // Mock signup response for offline local mode
    const mockUser = {
      id: "00000000-0000-0000-0000-000000000001",
      email,
      user_metadata: { full_name }
    };
    const mockSession = {
      access_token: `mock-token-${Date.now()}-${mockUser.id}`,
      token_type: "bearer",
      user: mockUser
    };

    return res.status(201).json({
      user: mockUser,
      session: mockSession,
      message: "Development registration successful"
    });
  } catch (err) {
    next(err);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Email and password required" } });
    }

    if (hasLiveSupabase && supabaseClient) {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        return res.status(401).json({ error: { code: "AUTH_ERROR", message: error.message } });
      }

      return res.json({
        user: data.user,
        session: data.session
      });
    }

    // Development fallback login
    const mockUser = {
      id: "00000000-0000-0000-0000-000000000001",
      email: email || "farmer.demo@agri.org",
      user_metadata: { full_name: "Kisan Ramesh Kumar" }
    };
    const mockSession = {
      access_token: `mock-token-${Date.now()}-${mockUser.id}`,
      token_type: "bearer",
      user: mockUser
    };

    return res.json({
      user: mockUser,
      session: mockSession
    });
  } catch (err) {
    next(err);
  }
});

export default router;
