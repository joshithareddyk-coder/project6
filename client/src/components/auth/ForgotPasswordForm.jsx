import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, CheckCircle2 } from "lucide-react";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="w-full max-w-md bg-white border border-slate-200 shadow-xl rounded-2xl p-8 text-slate-800">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Reset Password</h2>
        <p className="text-xs text-slate-500 mt-1">Enter your registered email to receive a password reset link</p>
      </div>

      {submitted ? (
        <div className="text-center py-4 space-y-3">
          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <p className="text-sm font-semibold text-slate-800">Reset Link Sent!</p>
          <p className="text-xs text-slate-500">Check your email inbox for instructions to set your new password.</p>
          <Link to="/login" className="inline-block text-xs font-semibold text-agri-600 hover:underline pt-2">
            Return to Login
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agri-600"
              placeholder="farmer@example.com"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-agri-600 hover:bg-agri-700 text-white font-semibold text-sm py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2"
          >
            <Mail className="w-4 h-4" />
            <span>Send Reset Instructions</span>
          </button>
        </form>
      )}

      <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
        Remembered password?{" "}
        <Link to="/login" className="font-semibold text-agri-600 hover:underline">
          Back to Login
        </Link>
      </div>
    </div>
  );
}
