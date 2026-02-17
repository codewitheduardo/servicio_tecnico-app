import { useState } from "react";
import { PresupuestoAlta } from "../models/Presupuesto";
import { presupuestosService } from "../services/presupuestoService";

export const useCreatePresupuesto = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createPresupuesto = async (data: PresupuestoAlta) => {
    setLoading(true);
    setError(null);
    try {
      await presupuestosService.create(data);
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Error al crear presupuesto",
      );
    } finally {
      setLoading(false);
    }
  };

  return { createPresupuesto, loading, error };
};
