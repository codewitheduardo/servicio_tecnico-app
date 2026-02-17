import {
  Presupuesto,
  PresupuestoAlta,
  PresupuestoEditarEstado,
  PresupuestoEditarMonto,
} from "../models/Presupuesto";
import { api } from "../services/api";

export const presupuestosService = {
  getAll: async (): Promise<Presupuesto[]> => {
    const res = await api.get("/Presupuesto/All");
    return res.data;
  },

  getById: async (id: number): Promise<Presupuesto> => {
    const res = await api.get(`/Presupuesto/Get/${id}`);
    return res.data;
  },

  create: async (presupuesto: PresupuestoAlta): Promise<void> => {
    await api.post("/Presupuesto/Create", presupuesto);
  },

  updateEstado: async (dto: PresupuestoEditarEstado): Promise<void> => {
    await api.patch("/Presupuesto/EditStatus", dto);
  },

  updateMonto: async (dto: PresupuestoEditarMonto): Promise<void> => {
    // Ajustá la ruta según tu API
    await api.patch("/Presupuesto/EditAmount", dto);
  },
};
