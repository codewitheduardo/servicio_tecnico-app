import { useCallback, useState } from "react";
import { Presupuesto } from "../models/Presupuesto";
import { presupuestosService } from "../services/presupuestoService";
import { mensajeDeError } from "../services/errores";

export const useFetchPresupuestos = () => {
  const [data, setData] = useState<Presupuesto[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPresupuestos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await presupuestosService.getAll();
      setData(response);
    } catch (err) {
      setError(mensajeDeError(err));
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
