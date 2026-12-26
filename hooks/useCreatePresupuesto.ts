import { useState } from "react";
import { PresupuestoAlta } from "../models/Presupuesto";
import { presupuestosService } from "../services/presupuestoService";
import { mensajeDeError } from "../services/errores";

export const useCreatePresupuesto = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createPresupuesto = async (data: PresupuestoAlta) => {
    setLoading(true);
    setError(null);
    try {
      await presupuestosService.create(data);
    } catch (err) {
      const mensaje = mensajeDeError(err, { esAlta: true });
      setError(mensaje);
      // La pantalla necesita enterarse: si no, avisa que guardó cuando no fue así.
      throw new Error(mensaje);
    } finally {
      setLoading(false);
    }
  };

  return { createPresupuesto, loading, error };
};
