import { useState } from "react";
import { ProductoAlta } from "../models/Producto";
import { productosService } from "../services/productoService";

export const useCreateProducto = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createProducto = async (data: ProductoAlta) => {
    setLoading(true);
    setError(null);
    try {
      await productosService.create(data);
    } catch (err: any) {
      setError(
        err.response?.data?.message || err.message || "Error al crear producto",
      );
    } finally {
      setLoading(false);
    }
  };

  return { createProducto, loading, error };
};
