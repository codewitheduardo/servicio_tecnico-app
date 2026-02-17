import { useState } from "react";
import { PresupuestoEditarMonto } from "../models/Presupuesto";
import { presupuestosService } from "../services/presupuestoService";

export const useUpdatePresupuestoMonto = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateMonto = async (
    dto: PresupuestoEditarMonto,
    refetch?: () => void,
  ) => {
    setLoading(true);
    setError(null);
    try {
      await presupuestosService.updateMonto(dto);
      if (refetch) refetch();
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Error al actualizar monto",
      );
    } finally {
      setLoading(false);
    }
  };

  return { updateMonto, loading, error };
};
