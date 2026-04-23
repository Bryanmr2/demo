import { useEffect, useMemo, useState } from "react";
import { getPlansByCity } from "../api/previsionQuoteApi";
import { groupPlans } from "../utils/previsionQuoteMappers";

export function usePrevisionPlans(city) {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!city) {
      setPlans([]);
      setError("");
      return;
    }

    const controller = new AbortController();

    async function loadData() {
      try {
        setLoading(true);
        setError("");
        const data = await getPlansByCity(city, controller.signal);
        setPlans(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setPlans([]);
          setError(err.message || "No fue posible cargar la información");
        }
      } finally {
        setLoading(false);
      }
    }

    loadData();

    return () => controller.abort();
  }, [city]);

  const grouped = useMemo(() => groupPlans(plans), [plans]);

  return {
    grouped,
    loading,
    error,
  };
}
