import React from "react";
import { RegisterForm } from "../components/auth/RegisterForm";

export function RegisterPage() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center p-6">
      <RegisterForm />
    </div>
  );
}
