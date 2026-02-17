import { useState } from "react";
import { PresupuestoEditarEstado } from "../models/Presupuesto";
import { presupuestosService } from "../services/presupuestoService";

export const useUpdatePresupuestoEstado = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateEstado = async (
    dto: PresupuestoEditarEstado,
    refetch?: () => void,
  ) => {
    setLoading(true);
    setError(null);
    try {
      await presupuestosService.updateEstado(dto);

      if (refetch) refetch();
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Error al actualizar estado",
      );
    } finally {
      setLoading(false);
    }
  };

  return { updateEstado, loading, error };
};
