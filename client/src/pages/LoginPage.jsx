import React from "react";
import { LoginForm } from "../components/auth/LoginForm";

export function LoginPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <LoginForm />
    </div>
  );
}
