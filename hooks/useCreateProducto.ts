import { useState } from "react";
import { ProductoAlta } from "../models/Producto";
import { productosService } from "../services/productoService";
import { mensajeDeError } from "../services/errores";

export const useCreateProducto = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createProducto = async (data: ProductoAlta) => {
    setLoading(true);
    setError(null);
    try {
      await productosService.create(data);
    } catch (err) {
      const mensaje = mensajeDeError(err, { esAlta: true });
      setError(mensaje);
      // La pantalla necesita enterarse: si no, avisa que guardó cuando no fue así.
      throw new Error(mensaje);
    } finally {
      setLoading(false);
    }
  };

  return { createProducto, loading, error };
};
