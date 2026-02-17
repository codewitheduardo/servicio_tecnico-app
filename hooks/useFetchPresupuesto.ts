import { useCallback, useEffect, useState } from "react";
import { Presupuesto } from "../models/Presupuesto";
import { presupuestosService } from "../services/presupuestoService";

export const useFetchPresupuesto = (id: number) => {
  const [data, setData] = useState<Presupuesto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPresupuesto = useCallback(async () => {
    setLoading(true);
    try {
      const res = await presupuestosService.getById(id);
      setData(res);
      setError(null);
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Error al cargar presupuesto",
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    let isMounted = true;
    if (isMounted) fetchPresupuesto();
    return () => {
      isMounted = false;
    };
  }, [fetchPresupuesto]);

  return { data, loading, error, refetch: fetchPresupuesto };
};
