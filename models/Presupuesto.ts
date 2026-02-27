export type EstadoPresupuesto =
  | "En espera"
  | "Confirmado"
  | "En proceso"
  | "Finalizado";

export type EstadoPresupuestoFiltro = EstadoPresupuesto | "Todos";

export type Presupuesto = {
  createdAt: any;
  id: number;
  fecha: string;
  direccion: string;
  cliente: string;
  descripcion: string;
  monto: number;
  estado: EstadoPresupuesto;
};

export type PresupuestoAlta = {
  fecha: string;
  direccion: string;
  cliente: string;
  descripcion: string;
  monto: number;
};

export type PresupuestoEditarEstado = {
  id: number;
  estado: EstadoPresupuesto;
};

export type PresupuestoEditarMonto = {
  id: number;
  monto: number;
};
