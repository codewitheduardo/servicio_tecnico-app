import { Producto, ProductoAlta } from "../models/Producto";
import { api } from "../services/api";

export const productosService = {
  getAll: async (): Promise<Producto[]> => {
    const res = await api.get("/Producto/All");
    return res.data;
  },

  getById: async (id: number): Promise<Producto> => {
    const res = await api.get(`/Producto/Get/${id}`);
    return res.data;
  },

  create: async (producto: ProductoAlta): Promise<void> => {
    await api.post("/Producto/Create", producto);
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/Producto/Delete/${id}`);
  },
};
