import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { UserPlus, AlertCircle } from "lucide-react";

export function RegisterForm() {
  const { register: registerAuth } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      full_name: "",
      email: "",
      password: "",
      state: "Telangana",
      district: "Karimnagar",
      preferred_language: "en"
    }
  });

  const onSubmit = async (data) => {
    setServerError(null);
    setSubmitting(true);
    try {
      await registerAuth(data);
      navigate("/dashboard");
    } catch (err) {
      setServerError(err.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white border border-slate-200 shadow-xl rounded-2xl p-8 text-slate-800">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Create Farmer Account</h2>
        <p className="text-xs text-slate-500 mt-1">Get personalized crop, fertilizer, disease & weather advisories</p>
      </div>

      {serverError && (
        <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl p-3 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
          <input
            type="text"
            {...register("full_name", { required: "Full name is required" })}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agri-600"
            placeholder="e.g. Ramesh Kumar"
          />
          {errors.full_name && <p className="text-xs text-rose-600 mt-1">{errors.full_name.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
          <input
            type="email"
            {...register("email", { required: "Email is required" })}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agri-600"
            placeholder="farmer@example.com"
          />
          {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
          <input
            type="password"
            {...register("password", { required: "Password required", minLength: { value: 6, message: "Min 6 characters" } })}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agri-600"
            placeholder="••••••••"
          />
          {errors.password && <p className="text-xs text-rose-600 mt-1">{errors.password.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">State</label>
            <input
              type="text"
              {...register("state", { required: "State required" })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">District</label>
            <input
              type="text"
              {...register("district", { required: "District required" })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Preferred Language</label>
          <select
            {...register("preferred_language")}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          >
            <option value="en">English</option>
            <option value="hi">Hindi (हिंदी)</option>
            <option value="te">Telugu (తెలుగు)</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-agri-600 hover:bg-agri-700 disabled:opacity-50 text-white font-semibold text-sm py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 mt-4"
        >
          <UserPlus className="w-4 h-4" />
          <span>{submitting ? "Creating Account..." : "Register Now"}</span>
        </button>
      </form>

      <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-agri-600 hover:underline">
          Sign In
        </Link>
      </div>
    </div>
  );
}
