import { useCallback, useEffect, useState } from "react";
import { Producto } from "../models/Producto";
import { productosService } from "../services/productoService";
import { mensajeDeError } from "../services/errores";

export const useFetchProducto = (id: number) => {
  const [data, setData] = useState<Producto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducto = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await productosService.getById(id);
      setData(res);
    } catch (err) {
      setError(mensajeDeError(err));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProducto();
  }, [fetchProducto]);

  return { data, loading, error, refetch: fetchProducto };
};
