import { useState } from "react";
import { PresupuestoEditarEstado } from "../models/Presupuesto";
import { presupuestosService } from "../services/presupuestoService";
import { mensajeDeError } from "../services/errores";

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
    } catch (err) {
      const mensaje = mensajeDeError(err);
      setError(mensaje);
      // La pantalla necesita enterarse: si no, avisa que guardó cuando no fue así.
      throw new Error(mensaje);
    } finally {
      setLoading(false);
    }
  };

  return { updateEstado, loading, error };
};
