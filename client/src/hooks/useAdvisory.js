import { useState } from "react";
import { api } from "../api/client";

export function useAdvisory() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const submitAdvisory = async (typeEndpoint, payload) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.post(`/advisory/${typeEndpoint}`, payload);
      return data.advisory;
    } catch (err) {
      const msg = err.message || "Failed to generate advisory report";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { submitAdvisory, loading, error, setError };
}
