import { useSyncExternalStore } from "react";
import { sesion } from "../services/sesion";

export const useSesion = () =>
  useSyncExternalStore(sesion.suscribir, sesion.actual, sesion.actual);
