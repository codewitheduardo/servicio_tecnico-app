import { useCallback, useState } from "react";
import { Producto } from "../models/Producto";
import { productosService } from "../services/productoService";

export const useFetchProductos = () => {
  const [data, setData] = useState<Producto[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const fetchProductos = useCallback(async () => {
    try {
      setLoading(true);
      setError(false);
      const response = await productosService.getAll();
      setData(response);
    } catch (err) {
      console.error("Error fetching productos:", err);
      setError(true);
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
