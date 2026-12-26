import { useCallback, useState } from "react";
import { Producto } from "../models/Producto";
import { productosService } from "../services/productoService";
import { mensajeDeError } from "../services/errores";

export const useFetchProductos = () => {
  const [data, setData] = useState<Producto[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProductos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await productosService.getAll();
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
    refetch: fetchProductos,
  };
};
