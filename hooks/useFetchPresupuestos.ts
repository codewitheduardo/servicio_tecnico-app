import { useCallback, useState } from "react";
import { Presupuesto } from "../models/Presupuesto";
import { presupuestosService } from "../services/presupuestoService";

export const useFetchPresupuestos = () => {
  const [data, setData] = useState<Presupuesto[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const fetchPresupuestos = useCallback(async () => {
    try {
      setLoading(true);
      setError(false);
      const response = await presupuestosService.getAll();
      setData(response);
    } catch (err) {
      console.error("Error fetching presupuestos:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchPresupuestos,
  };
};
