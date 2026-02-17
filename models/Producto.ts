export type TipoProducto = "Camara" | "Kit" | "DVR" | "Cableado";
export type TipoProductoFiltro = TipoProducto | "Todos";

export type Producto = {
  id: number;
  tipo: TipoProducto;
  descripcion: string;
  precio: number;
};

export type ProductoAlta = {
  tipo: TipoProducto;
  descripcion: string;
  precio: number;
};
