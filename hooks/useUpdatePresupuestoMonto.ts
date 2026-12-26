import { useState } from "react";
import { PresupuestoEditarMonto } from "../models/Presupuesto";
import { presupuestosService } from "../services/presupuestoService";
import { mensajeDeError } from "../services/errores";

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
    } catch (err) {
      const mensaje = mensajeDeError(err);
      setError(mensaje);
      // La pantalla necesita enterarse: si no, avisa que guardó cuando no fue así.
      throw new Error(mensaje);
    } finally {
      setLoading(false);
    }
  };

  return { updateMonto, loading, error };
};
