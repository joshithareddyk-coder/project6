import React, { createContext, useContext, useState, useEffect } from "react";
import { api } from "../api/client";
import { supabase, isLiveSupabase } from "../lib/supabaseClient";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState({
    full_name: "Kisan Ramesh Kumar",
    preferred_language: "en",
    state: "Telangana",
    district: "Karimnagar",
    phone: "+91 98765 43210"
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function initAuth() {
      try {
        const token = localStorage.getItem("agri_token");
        if (token) {
          try {
            const data = await api.get("/profile");
            if (data.profile) {
              setProfile(data.profile);
              setUser({ id: data.profile.id, email: "farmer.demo@agri.org" });
            }
          } catch (e) {
            console.warn("Profile fetch failed, resetting session", e);
            localStorage.removeItem("agri_token");
          }
        } else {
          // Default development demo user initialization
          const demoUser = { id: "00000000-0000-0000-0000-000000000001", email: "farmer.demo@agri.org" };
          setUser(demoUser);
          localStorage.setItem("agri_token", `mock-token-${Date.now()}-${demoUser.id}`);
        }
      } catch (err) {
        console.error("Auth init error:", err);
      } finally {
        setLoading(false);
      }
    }

    initAuth();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await api.post("/auth/login", { email, password });
      setUser(data.user);
      if (data.session?.access_token) {
        localStorage.setItem("agri_token", data.session.access_token);
      }
      return data;
    } finally {
      setLoading(false);
    }
  };

  const register = async (formData) => {
    setLoading(true);
    try {
      const data = await api.post("/auth/signup", formData);
      setUser(data.user);
      if (data.session?.access_token) {
        localStorage.setItem("agri_token", data.session.access_token);
      }
      return data;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    if (isLiveSupabase) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem("agri_token");
    setUser(null);
  };

  const updateProfileState = (updated) => {
    setProfile(prev => ({ ...prev, ...updated }));
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, login, register, logout, updateProfileState }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
